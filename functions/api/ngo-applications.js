/**
 * Cloudflare Pages Function — NGO Data Impact Programme Application Endpoint
 * Endpoint: POST /api/ngo-applications
 * Security:
 * - Strictly rejects GET / PUT / DELETE / PATCH (no public reads of applicant PII).
 * - Server-side validation on every field, type, length, URL, email & year.
 * - Honeypot spam check & 24-hour duplicate-submission guard using parameterised D1 queries.
 * - Never leaks DB errors or internal schema details to callers.
 */

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff"
};

const MAX_BODY_BYTES = 24 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...JSON_HEADERS, ...extraHeaders }
  });
}

function cleanStr(val, maxLen) {
  if (typeof val !== "string") return "";
  return val.trim().replace(/\s+/g, " ").slice(0, maxLen);
}

function cleanMultiline(val, maxLen) {
  if (typeof val !== "string") return "";
  return val.trim().replace(/\r\n/g, "\n").slice(0, maxLen);
}

export function validateApplicationPayload(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { errors: { _form: "Invalid application payload." } };
  }

  // Honeypot anti-spam trap (hidden field humans leave empty)
  if (typeof raw.company_fax === "string" && raw.company_fax.trim().length > 0) {
    return { spam: true };
  }

  const currentYear = new Date().getUTCFullYear();
  const data = {
    organisation_name: cleanStr(raw.organisation_name, 160),
    website: cleanStr(raw.website, 240) || null,
    country: cleanStr(raw.country, 100),
    city: cleanStr(raw.city, 100),
    organisation_type: cleanStr(raw.organisation_type, 100),
    year_established: raw.year_established === "" || raw.year_established === null || raw.year_established === undefined
      ? null
      : Number(raw.year_established),
    applicant_name: cleanStr(raw.applicant_name, 120),
    applicant_role: cleanStr(raw.applicant_role, 120),
    email: cleanStr(raw.email, 180).toLowerCase(),
    phone: cleanStr(raw.phone, 40) || null,
    mission_description: cleanMultiline(raw.mission_description, 1500),
    challenge_description: cleanMultiline(raw.challenge_description, 1500),
    requested_support: cleanStr(raw.requested_support, 160),
    current_tools: cleanStr(raw.current_tools, 500),
    desired_outcome: cleanMultiline(raw.desired_outcome, 1000),
    preferred_month: cleanStr(raw.preferred_month, 40),
    consent_authority: raw.consent_authority === true,
    consent_contact: raw.consent_contact === true,
    consent_limits: raw.consent_limits === true
  };

  const errors = {};
  if (data.organisation_name.length < 2) errors.organisation_name = "Enter your organisation name (at least 2 characters).";
  if (data.website) {
    try {
      const parsed = new URL(data.website);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        errors.website = "Website must start with https:// or http://.";
      }
    } catch {
      errors.website = "Enter a valid website URL including https://.";
    }
  }
  if (data.country.length < 2) errors.country = "Enter your organisation's country.";
  if (data.city.length < 2) errors.city = "Enter your organisation's city.";
  if (data.organisation_type.length < 2) errors.organisation_type = "Select an organisation type.";
  if (data.year_established !== null) {
    if (!Number.isInteger(data.year_established) || data.year_established < 1800 || data.year_established > currentYear) {
      errors.year_established = `Enter a valid year between 1800 and ${currentYear}.`;
    }
  }
  if (data.applicant_name.length < 2) errors.applicant_name = "Enter your full name.";
  if (data.applicant_role.length < 2) errors.applicant_role = "Enter your role or designation.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Enter a valid official email address.";
  if (data.mission_description.length < 15) errors.mission_description = "Provide at least 15 characters describing your organisation's mission.";
  if (data.challenge_description.length < 15) errors.challenge_description = "Provide at least 15 characters describing your data challenge.";
  if (data.requested_support.length < 2) errors.requested_support = "Select what you would like help with.";
  if (data.current_tools.length < 2) errors.current_tools = "List the tools or spreadsheets you currently use.";
  if (data.desired_outcome.length < 10) errors.desired_outcome = "Share what outcome would make this engagement successful.";
  if (data.preferred_month.length < 4) errors.preferred_month = "Select a preferred month.";
  if (!data.consent_authority) errors.consent_authority = "Authority confirmation is required.";
  if (!data.consent_contact) errors.consent_contact = "Contact consent is required.";
  if (!data.consent_limits) errors.consent_limits = "Please acknowledge the programme limits.";

  if (Object.keys(errors).length > 0) {
    return { errors };
  }
  return { data };
}

async function sendOptionalEmailNotifications(env, record) {
  const apiKey = env.RESEND_API_KEY;
  const toTeam = env.NOTIFICATION_TO_EMAIL;
  const fromAddr = env.NOTIFICATION_FROM_EMAIL;
  if (!apiKey || !toTeam || !fromAddr) return;

  const sendMail = (to, subject, text) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ from: fromAddr, to, subject, text })
    });

  await Promise.allSettled([
    sendMail(
      [toTeam],
      `New NGO Data Impact Application: ${record.organisation_name} (${record.preferred_month})`,
      [
        `Reference: ${record.id}`,
        `Organisation: ${record.organisation_name} (${record.country}, ${record.city})`,
        `Applicant: ${record.applicant_name} (${record.applicant_role}) <${record.email}>`,
        `Requested Support: ${record.requested_support}`,
        `Preferred Month: ${record.preferred_month}`
      ].join("\n")
    ),
    sendMail(
      [record.email],
      "Application Received — Sushil Consulting NGO Data Impact Programme",
      `Hello ${record.applicant_name},\n\nThank you for applying to the NGO Data Impact Programme (Reference: ${record.id}). We have received your application for ${record.organisation_name} and will contact you if your organisation is shortlisted.\n\nWarm regards,\nSushil Consulting`
    )
  ]);
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const contentType = (request.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return jsonResponse({ ok: false, message: "Expected application/json request body." }, 415);
  }

  let bodyText = "";
  try {
    bodyText = await request.text();
  } catch {
    return jsonResponse({ ok: false, message: "Unable to read request payload." }, 400);
  }

  if (bodyText.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, message: "Application submission exceeds size limit." }, 413);
  }

  let raw;
  try {
    raw = JSON.parse(bodyText);
  } catch {
    return jsonResponse({ ok: false, message: "Malformed JSON payload." }, 400);
  }

  const validation = validateApplicationPayload(raw);
  if (validation.spam) {
    return jsonResponse(
      {
        ok: true,
        referenceId: "received",
        message:
          "Thank you for applying to the NGO Data Impact Programme. We have received your application and will review it. Our team will contact you if your organisation is shortlisted."
      },
      202
    );
  }

  if (validation.errors) {
    return jsonResponse(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors: validation.errors
      },
      400
    );
  }

  if (!env || !env.DB) {
    return jsonResponse(
      {
        ok: false,
        message: "Application storage database is not bound in this environment. Please contact sushil.mediation@gmail.com directly."
      },
      503
    );
  }

  const d = validation.data;
  const nowIso = new Date().toISOString();
  const cutoffIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  try {
    // Prevent accidental repeat submissions or rapid duplicate spam within 24 hours
    const existing = await env.DB.prepare(
      `SELECT id FROM ngo_programme_applications
       WHERE lower(email) = ?1 AND lower(organisation_name) = ?2 AND preferred_month = ?3 AND created_at >= ?4
       LIMIT 1`
    )
      .bind(d.email, d.organisation_name.toLowerCase(), d.preferred_month, cutoffIso)
      .first();

    if (existing) {
      return jsonResponse(
        {
          ok: false,
          message:
            "An application for this organisation and preferred month has already been received recently from this email address. Please email sushil.mediation@gmail.com if you need to update your submission."
        },
        409
      );
    }

    const id = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO ngo_programme_applications (
        id, organisation_name, website, country, city, organisation_type, year_established,
        applicant_name, applicant_role, email, phone,
        mission_description, challenge_description, requested_support, current_tools, desired_outcome, preferred_month,
        consent_authority, consent_contact, consent_limits, status, created_at
      ) VALUES (
        ?1, ?2, ?3, ?4, ?5, ?6, ?7,
        ?8, ?9, ?10, ?11,
        ?12, ?13, ?14, ?15, ?16, ?17,
        ?18, ?19, ?20, 'received', ?21
      )`
    )
      .bind(
        id,
        d.organisation_name,
        d.website,
        d.country,
        d.city,
        d.organisation_type,
        d.year_established,
        d.applicant_name,
        d.applicant_role,
        d.email,
        d.phone,
        d.mission_description,
        d.challenge_description,
        d.requested_support,
        d.current_tools,
        d.desired_outcome,
        d.preferred_month,
        1,
        1,
        1,
        nowIso
      )
      .run();

    if (typeof context.waitUntil === "function") {
      context.waitUntil(sendOptionalEmailNotifications(env, { id, ...d }));
    }

    return jsonResponse(
      {
        ok: true,
        referenceId: id,
        message:
          "Thank you for applying to the NGO Data Impact Programme. We have received your application and will review it. Our team will contact you if your organisation is shortlisted."
      },
      201
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        message: "We could not save your application right now due to a temporary server error. Please try again shortly or email sushil.mediation@gmail.com."
      },
      500
    );
  }
}

export async function onRequest() {
  // Anonymous GET / PUT / DELETE requests must never read or modify applicant submissions
  return jsonResponse(
    { ok: false, message: "Method not allowed. Direct reading of NGO applications is restricted to administrators." },
    405,
    { Allow: "POST" }
  );
}
