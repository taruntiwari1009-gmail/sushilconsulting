/**
 * Sushil Consulting — NGO Data Impact Programme Application Form Controller
 * Submits JSON safely to POST /api/ngo-applications (Cloudflare Pages Function + D1).
 */

(function () {
  "use strict";

  const form = document.getElementById("ngo-application-form");
  if (!form) return;

  const endpoint = form.dataset.endpoint || "/api/ngo-applications";
  const submitBtn = document.getElementById("ngo-submit-btn");
  const statusNote = document.getElementById("ngo-form-status");
  const successPanel = document.getElementById("ngo-success-panel");
  const successText = document.getElementById("ngo-success-text");
  const refIdEl = document.getElementById("ngo-ref-id");

  const currentYear = new Date().getFullYear();

  const validators = {
    organisation_name: (v) =>
      v.trim().length < 2 ? "Please enter your organisation name (at least 2 characters)." : "",
    website: (v) => {
      const t = v.trim();
      if (!t) return "";
      try {
        const u = new URL(t);
        return u.protocol === "https:" || u.protocol === "http:"
          ? ""
          : "Website URL must start with https:// or http://.";
      } catch {
        return "Please enter a valid URL starting with https:// or leave blank.";
      }
    },
    country: (v) => (v.trim().length < 2 ? "Please enter your country." : ""),
    city: (v) => (v.trim().length < 2 ? "Please enter your city." : ""),
    organisation_type: (v) => (!v ? "Please select an organisation type." : ""),
    year_established: (v) => {
      const t = v.trim();
      if (!t) return "";
      const y = Number(t);
      return Number.isInteger(y) && y >= 1800 && y <= currentYear
        ? ""
        : `Enter a valid year between 1800 and ${currentYear}.`;
    },
    applicant_name: (v) => (v.trim().length < 2 ? "Please enter your name." : ""),
    applicant_role: (v) => (v.trim().length < 2 ? "Please enter your role or designation." : ""),
    email: (v) => {
      const t = v.trim();
      if (!t) return "Please enter your official email address.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)
        ? ""
        : "Enter a valid email address (for example, name@organisation.org).";
    },
    mission_description: (v) =>
      v.trim().length < 15 ? "Please share at least 15 characters describing your mission." : "",
    challenge_description: (v) =>
      v.trim().length < 15 ? "Please share at least 15 characters describing your data challenge." : "",
    requested_support: (v) => (!v ? "Please select what you would like help with." : ""),
    current_tools: (v) => (v.trim().length < 2 ? "Please list current tools or spreadsheets." : ""),
    desired_outcome: (v) =>
      v.trim().length < 10 ? "Please describe the desired outcome (at least 10 characters)." : "",
    preferred_month: (v) => (!v ? "Please select a preferred month." : ""),
    consent_authority: (c) => (!c ? "Please confirm your authority to submit." : ""),
    consent_contact: (c) => (!c ? "Please confirm permission to contact you." : ""),
    consent_limits: (c) => (!c ? "Please acknowledge the programme limits." : "")
  };

  const setFieldError = (input, message) => {
    if (!input) return;
    const errEl = document.getElementById(`${input.id}-error`);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    }
  };

  Object.keys(validators).forEach((name) => {
    const input = form.elements.namedItem(name);
    if (!input) return;
    const isCheck = input.type === "checkbox";
    input.addEventListener(isCheck ? "change" : "blur", () => {
      setFieldError(input, validators[name](isCheck ? input.checked : input.value));
    });
    if (!isCheck) {
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          setFieldError(input, validators[name](input.value));
        }
      });
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let firstInvalid = null;
    let errorCount = 0;

    Object.keys(validators).forEach((name) => {
      const input = form.elements.namedItem(name);
      if (!input) return;
      const val = input.type === "checkbox" ? input.checked : input.value;
      const msg = validators[name](val);
      setFieldError(input, msg);
      if (msg) {
        errorCount += 1;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (firstInvalid) {
      if (statusNote) {
        statusNote.textContent = `Please resolve ${errorCount} highlighted ${errorCount === 1 ? "field" : "fields"} above.`;
        statusNote.className = "form-status-note is-error";
      }
      firstInvalid.focus();
      return;
    }

    const payload = {
      organisation_name: form.elements.namedItem("organisation_name").value.trim(),
      website: form.elements.namedItem("website").value.trim() || null,
      country: form.elements.namedItem("country").value.trim(),
      city: form.elements.namedItem("city").value.trim(),
      organisation_type: form.elements.namedItem("organisation_type").value,
      year_established: form.elements.namedItem("year_established").value.trim() || null,
      applicant_name: form.elements.namedItem("applicant_name").value.trim(),
      applicant_role: form.elements.namedItem("applicant_role").value.trim(),
      email: form.elements.namedItem("email").value.trim(),
      phone: form.elements.namedItem("phone").value.trim() || null,
      mission_description: form.elements.namedItem("mission_description").value.trim(),
      challenge_description: form.elements.namedItem("challenge_description").value.trim(),
      requested_support: form.elements.namedItem("requested_support").value,
      current_tools: form.elements.namedItem("current_tools").value.trim(),
      desired_outcome: form.elements.namedItem("desired_outcome").value.trim(),
      preferred_month: form.elements.namedItem("preferred_month").value,
      consent_authority: form.elements.namedItem("consent_authority").checked,
      consent_contact: form.elements.namedItem("consent_contact").checked,
      consent_limits: form.elements.namedItem("consent_limits").checked,
      company_fax: form.elements.namedItem("company_fax")?.value || ""
    };

    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    submitBtn.textContent = "Submitting application…";
    if (statusNote) {
      statusNote.textContent = "Validating and storing application securely…";
      statusNote.className = "form-status-note";
    }

    try {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await resp.json().catch(() => ({}));

      if (!resp.ok || !result.ok) {
        if (result.errors && typeof result.errors === "object") {
          Object.entries(result.errors).forEach(([field, msg]) => {
            const el = form.elements.namedItem(field);
            if (el) setFieldError(el, String(msg));
          });
        }
        throw new Error(
          result.message || "We could not submit your application right now. Please try again."
        );
      }

      form.hidden = true;
      if (successText) {
        successText.textContent =
          result.message ||
          "Thank you for applying to the NGO Data Impact Programme. We have received your application and will review it. Our team will contact you if your organisation is shortlisted.";
      }
      if (refIdEl) refIdEl.textContent = result.referenceId || "Recorded";
      if (successPanel) {
        successPanel.hidden = false;
        successPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } catch (err) {
      if (statusNote) {
        statusNote.textContent =
          err instanceof Error
            ? err.message
            : "Submission error — please check your inputs or email sushil.mediation@gmail.com.";
        statusNote.className = "form-status-note is-error";
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      submitBtn.innerHTML = originalLabel;
    }
  });
})();
