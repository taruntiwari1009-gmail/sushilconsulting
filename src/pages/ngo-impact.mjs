import { NGO_IMPACT } from "../data/ngo-impact.mjs";
import { SITE } from "../data/site.mjs";
import { ARROW_UP_RIGHT, renderSinglePage } from "../templates/layout.mjs";

function upcomingMonths(count = 6) {
  const formatter = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
  const now = new Date();
  const list = [];
  for (let i = 1; i <= count; i += 1) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const val = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    list.push({ value: val, label: formatter.format(d) });
  }
  return list;
}

export function buildNgoImpactPage(siteUrl = SITE.baseUrl, versions = {}) {
  const normalizedBase = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${normalizedBase}/ngo-impact/`;
  const appScript = `../assets/js/ngo-application.js?v=${versions.ngoJsVersion || "1"}`;
  const months = upcomingMonths(6);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: NGO_IMPACT.title,
    description: NGO_IMPACT.description,
    url: canonicalUrl,
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
      url: `${normalizedBase}/`
    }
  };

  const bodyContent = `
  <!-- 01. NGO IMPACT HERO -->
  <section class="ngo-hero">
    <div class="container ngo-hero-grid">
      <div>
        <span class="eyebrow">Sushil Consulting · NGO Data Impact Programme</span>
        <h1 class="display-xl" style="margin-top:14px;">Helping those who create impact, make a <span class="serif-accent">greater impact with data.</span></h1>
        <p class="lead" style="margin-top:16px;max-width:590px;">${NGO_IMPACT.heroSupporting}</p>

        <div class="btn-group" style="margin-top:26px;">
          <a class="btn btn-primary" href="#ngo-apply" data-magnetic>Apply for the Programme ${ARROW_UP_RIGHT}</a>
          <a class="btn btn-secondary" href="#ngo-offer">Explore What We Offer</a>
        </div>
      </div>

      <aside class="ngo-summary-panel" aria-label="Monthly programme summary">
        <div class="ngo-panel-head">
          <span class="tag tag--mint">Social Impact Initiative</span>
          <span class="mono-index" style="color:var(--muted-grey);">MONTHLY CYCLE</span>
        </div>
        <h2>Complimentary, scoped analytical support</h2>
        <div class="ngo-metric-grid">
          <div class="ngo-metric-cell">
            <small>SELECTION CADENCE</small>
            <strong>1 NGO / month</strong>
            <span>Focused individual review</span>
          </div>
          <div class="ngo-metric-cell">
            <small>COMPLIMENTARY SCOPE</small>
            <strong>Up to 5 hours</strong>
            <span>Zero consulting fees</span>
          </div>
          <div class="ngo-metric-cell">
            <small>TARGET OUTPUT</small>
            <strong>1 deliverable</strong>
            <span>Mutually scoped &amp; realistic</span>
          </div>
          <div class="ngo-metric-cell">
            <small>ELIGIBILITY</small>
            <strong>Global NGOs</strong>
            <span>Remote collaboration</span>
          </div>
        </div>
        <p class="ngo-panel-note">Applications are evaluated on alignment and 5-hour feasibility. Submission does not guarantee selection.</p>
      </aside>
    </div>
  </section>

  <!-- 02. WHY THIS PROGRAMME EXISTS -->
  <section class="section surface-white hairline-top" id="why-programme">
    <div class="container ngo-why-grid">
      <div class="reveal">
        <span class="eyebrow">Why This Programme Exists</span>
        <h2 class="display-lg" style="margin-top:10px;">Built for practical operational relief, not charity spectacle.</h2>
      </div>
      <div class="ngo-why-copy reveal">
        ${NGO_IMPACT.whyExists.map((p) => `<p>${p}</p>`).join("")}
      </div>
    </div>
  </section>

  <!-- 03. WHAT WE OFFER -->
  <section class="section surface-lilac hairline-top" id="ngo-offer">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">What We Offer</span>
          <h2 class="display-lg">Six focused ways a 5-hour engagement can help.</h2>
          <p class="lead">Every selected organisation agrees on one realistic deliverable matched to its needs and tools — rather than trying to tackle every area at once.</p>
        </div>
      </div>

      <div class="ngo-offer-grid reveal">
        ${NGO_IMPACT.offerings
          .map(
            (card) => `
        <article class="ngo-offer-card ngo-offer-card--${card.tone}">
          <span class="mono-index" style="color:var(--accent-violet);">${card.num}</span>
          <h3>${card.title}</h3>
          <p>${card.description}</p>
          <div class="ngo-offer-example">${card.example}</div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 04. HOW IT WORKS & PROGRAMME LIMITS -->
  <section class="section surface-white hairline-top" id="ngo-how">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Process &amp; Transparency</span>
          <h2 class="display-lg">How the monthly selection works.</h2>
          <p class="lead">A straightforward four-step rhythm with explicit boundaries so expectations stay clear from the start.</p>
        </div>
      </div>

      <div class="ngo-steps-grid reveal">
        ${NGO_IMPACT.processSteps
          .map(
            (st) => `
        <div class="ngo-step-card">
          <span class="mono-index" style="color:var(--accent-violet);">${st.num}</span>
          <h3>${st.title}</h3>
          <p>${st.description}</p>
        </div>`
          )
          .join("")}
      </div>

      <div class="ngo-limits-panel reveal" id="ngo-limits">
        <div>
          <span class="mono-index" style="color:var(--lavender);">PROGRAMME BOUNDARIES</span>
          <h3 class="display-md" style="margin-top:8px;">Clear programme limits upfront.</h3>
          <p style="margin:10px 0 0;font-size:14px;color:rgba(250,249,246,0.78);max-width:360px;">Transparency protects both applicants' planning and the quality of each monthly collaboration.</p>
        </div>
        <ul class="ngo-limits-list">
          ${NGO_IMPACT.limits.map((lim) => `<li>${lim}</li>`).join("")}
        </ul>
      </div>
    </div>
  </section>

  <!-- 05. FUTURE CASE STUDIES & SOCIAL IMPACT -->
  <section class="section surface-ivory hairline-top" id="ngo-outcomes">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Social Impact &amp; Case Studies</span>
          <h2 class="display-lg">Measurable outcomes, shared responsibly.</h2>
        </div>
        <span class="tag tag--lavender">New Initiative · Launch Cohort</span>
      </div>

      <div class="ngo-empty-stories reveal">
        <div class="ngo-empty-stories-lead">
          <span class="mono-index" style="color:var(--accent-violet);">IN PREPARATION</span>
          <h3 class="display-md" style="margin-top:8px;">Impact stories are coming soon. We look forward to sharing the outcomes of our NGO collaborations.</h3>
          <p style="margin:10px 0 0;color:var(--ink-secondary);max-width:600px;">Sushil Consulting has just launched this initiative and does not publish invented beneficiaries, logos or statistics. Completed collaborations will only be documented here with explicit organisational permission.</p>
        </div>

        <div class="ngo-story-schema-box">
          <span class="mono-index" style="color:var(--muted-grey);">FUTURE CASE STUDY STRUCTURE</span>
          <ul>
            ${NGO_IMPACT.caseStudyFields.map((f) => `<li>${f}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- 06. APPLICATION FORM -->
  <section class="section invitation-section" id="ngo-apply">
    <div class="container ngo-apply-grid">
      <div class="reveal">
        <span class="eyebrow">Application Form</span>
        <h2 class="display-lg" style="margin-top:12px;">Apply for a monthly <span class="serif-accent">impact slot.</span></h2>
        <p class="lead" style="margin-top:14px;">Tell us about your organisation, current spreadsheets or systems, and one practical challenge you would like support addressing.</p>

        <div class="ngo-privacy-box">
          <small>DATA MINIMISATION &amp; PRIVACY NOTICE</small>
          <p><strong>Do not submit beneficiary names, medical records, financial account details or sensitive personal data</strong> inside this form. Share only organisational context and high-level workflow descriptions.</p>
        </div>

        <div class="invitation-note">
          <small>Questions Before Applying?</small>
          <p>Reach us directly at <a class="btn-inline" href="mailto:${SITE.email}">${SITE.email} ${ARROW_UP_RIGHT}</a></p>
        </div>
      </div>

      <div class="enquiry-panel reveal">
        <form id="ngo-application-form" data-endpoint="/api/ngo-applications" novalidate>
          <!-- Honeypot field for automated spam filtering (hidden from screen readers and users) -->
          <div style="position:absolute;left:-9999px;opacity:0;height:0;overflow:hidden;" aria-hidden="true">
            <label for="ngo-company-fax">Leave empty</label>
            <input id="ngo-company-fax" name="company_fax" type="text" tabindex="-1" autocomplete="off">
          </div>

          <fieldset class="ngo-fieldset">
            <legend>1 · Organisation Information</legend>
            <div class="form-row-2">
              <div class="form-field">
                <label for="ngo-org-name">NGO / organisation name <span class="req-star" aria-hidden="true">*</span></label>
                <input id="ngo-org-name" name="organisation_name" type="text" required aria-required="true" aria-describedby="ngo-org-name-error" placeholder="Registered or initiative name">
                <span class="field-error" id="ngo-org-name-error" role="alert"></span>
              </div>

              <div class="form-field">
                <label for="ngo-website">Website <span class="opt-label">(optional)</span></label>
                <input id="ngo-website" name="website" type="url" aria-describedby="ngo-website-error" placeholder="https://example.org">
                <span class="field-error" id="ngo-website-error" role="alert"></span>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-field">
                <label for="ngo-country">Country <span class="req-star" aria-hidden="true">*</span></label>
                <input id="ngo-country" name="country" type="text" required aria-required="true" aria-describedby="ngo-country-error" placeholder="e.g. India, United Kingdom, Kenya">
                <span class="field-error" id="ngo-country-error" role="alert"></span>
              </div>

              <div class="form-field">
                <label for="ngo-city">City <span class="req-star" aria-hidden="true">*</span></label>
                <input id="ngo-city" name="city" type="text" required aria-required="true" aria-describedby="ngo-city-error" placeholder="Primary city or town">
                <span class="field-error" id="ngo-city-error" role="alert"></span>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-field">
                <label for="ngo-org-type">Organisation type <span class="req-star" aria-hidden="true">*</span></label>
                <select id="ngo-org-type" name="organisation_type" required aria-required="true" aria-describedby="ngo-org-type-error">
                  <option value="">Select type</option>
                  <option value="Registered Nonprofit / Charity">Registered Nonprofit / Charity</option>
                  <option value="Trust / Foundation / Society">Trust / Foundation / Society</option>
                  <option value="Community / Grassroots Initiative">Community / Grassroots Initiative</option>
                  <option value="Nonprofit Research / Education Body">Nonprofit Research / Education Body</option>
                  <option value="Social-Impact Organisation">Social-Impact Organisation</option>
                </select>
                <span class="field-error" id="ngo-org-type-error" role="alert"></span>
              </div>

              <div class="form-field">
                <label for="ngo-year">Year established <span class="opt-label">(optional)</span></label>
                <input id="ngo-year" name="year_established" type="number" min="1800" max="2026" aria-describedby="ngo-year-error" placeholder="e.g. 2018">
                <span class="field-error" id="ngo-year-error" role="alert"></span>
              </div>
            </div>
          </fieldset>

          <fieldset class="ngo-fieldset">
            <legend>2 · Contact Information</legend>
            <div class="form-row-2">
              <div class="form-field">
                <label for="ngo-applicant-name">Applicant name <span class="req-star" aria-hidden="true">*</span></label>
                <input id="ngo-applicant-name" name="applicant_name" type="text" required aria-required="true" aria-describedby="ngo-applicant-name-error" placeholder="Your full name">
                <span class="field-error" id="ngo-applicant-name-error" role="alert"></span>
              </div>

              <div class="form-field">
                <label for="ngo-applicant-role">Role / designation <span class="req-star" aria-hidden="true">*</span></label>
                <input id="ngo-applicant-role" name="applicant_role" type="text" required aria-required="true" aria-describedby="ngo-applicant-role-error" placeholder="e.g. Programme Manager, Trustee">
                <span class="field-error" id="ngo-applicant-role-error" role="alert"></span>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-field">
                <label for="ngo-email">Official email address <span class="req-star" aria-hidden="true">*</span></label>
                <input id="ngo-email" name="email" type="email" required aria-required="true" aria-describedby="ngo-email-error" placeholder="name@organisation.org">
                <span class="field-error" id="ngo-email-error" role="alert"></span>
              </div>

              <div class="form-field">
                <label for="ngo-phone">Phone number <span class="opt-label">(optional)</span></label>
                <input id="ngo-phone" name="phone" type="tel" aria-describedby="ngo-phone-error" placeholder="+44 / +91 / +1 ...">
                <span class="field-error" id="ngo-phone-error" role="alert"></span>
              </div>
            </div>
          </fieldset>

          <fieldset class="ngo-fieldset">
            <legend>3 · Project Requirements</legend>
            <div class="form-field">
              <label for="ngo-mission">Brief description of your organisation's mission <span class="req-star" aria-hidden="true">*</span></label>
              <textarea id="ngo-mission" name="mission_description" rows="3" required aria-required="true" aria-describedby="ngo-mission-error" placeholder="What does your organisation focus on and whom does it serve?"></textarea>
              <span class="field-error" id="ngo-mission-error" role="alert"></span>
            </div>

            <div class="form-field">
              <label for="ngo-challenge">What data-related challenge are you trying to solve? <span class="req-star" aria-hidden="true">*</span></label>
              <textarea id="ngo-challenge" name="challenge_description" rows="3" required aria-required="true" aria-describedby="ngo-challenge-error" placeholder="e.g. Fragmented donor/programme spreadsheets or slow manual impact reports."></textarea>
              <span class="field-error" id="ngo-challenge-error" role="alert"></span>
            </div>

            <div class="form-row-2">
              <div class="form-field">
                <label for="ngo-support">What would you like our help with? <span class="req-star" aria-hidden="true">*</span></label>
                <select id="ngo-support" name="requested_support" required aria-required="true" aria-describedby="ngo-support-error">
                  <option value="">Select primary area</option>
                  ${NGO_IMPACT.supportOptions.map((opt) => `<option value="${opt}">${opt}</option>`).join("")}
                </select>
                <span class="field-error" id="ngo-support-error" role="alert"></span>
              </div>

              <div class="form-field">
                <label for="ngo-month">Preferred month for engagement <span class="req-star" aria-hidden="true">*</span></label>
                <select id="ngo-month" name="preferred_month" required aria-required="true" aria-describedby="ngo-month-error">
                  <option value="">Select month</option>
                  ${months.map((m) => `<option value="${m.label}">${m.label}</option>`).join("")}
                </select>
                <span class="field-error" id="ngo-month-error" role="alert"></span>
              </div>
            </div>

            <div class="form-field">
              <label for="ngo-tools">What tools or systems do you currently use? <span class="req-star" aria-hidden="true">*</span></label>
              <input id="ngo-tools" name="current_tools" type="text" required aria-required="true" aria-describedby="ngo-tools-error" placeholder="e.g. Excel, Google Sheets, Google Forms, Salesforce NPSP, SQL, Power BI">
              <span class="field-error" id="ngo-tools-error" role="alert"></span>
            </div>

            <div class="form-field">
              <label for="ngo-outcome">What outcome would make this engagement successful? <span class="req-star" aria-hidden="true">*</span></label>
              <textarea id="ngo-outcome" name="desired_outcome" rows="2" required aria-required="true" aria-describedby="ngo-outcome-error" placeholder="Describe one realistic 5-hour deliverable that would materially help your team."></textarea>
              <span class="field-error" id="ngo-outcome-error" role="alert"></span>
            </div>
          </fieldset>

          <fieldset class="ngo-fieldset">
            <legend>4 · Acknowledgements &amp; Consent</legend>
            <div class="checkbox-field">
              <input id="ngo-consent-authority" name="consent_authority" type="checkbox" required aria-required="true" aria-describedby="ngo-consent-authority-error">
              <label for="ngo-consent-authority">I confirm that I am authorised to submit this application on behalf of the organisation. <span class="req-star" aria-hidden="true">*</span></label>
            </div>
            <span class="field-error" id="ngo-consent-authority-error" role="alert" style="display:block;margin:-10px 0 12px;"></span>

            <div class="checkbox-field">
              <input id="ngo-consent-contact" name="consent_contact" type="checkbox" required aria-required="true" aria-describedby="ngo-consent-contact-error">
              <label for="ngo-consent-contact">I agree that Sushil Consulting may contact me regarding this application. <span class="req-star" aria-hidden="true">*</span></label>
            </div>
            <span class="field-error" id="ngo-consent-contact-error" role="alert" style="display:block;margin:-10px 0 12px;"></span>

            <div class="checkbox-field">
              <input id="ngo-consent-limits" name="consent_limits" type="checkbox" required aria-required="true" aria-describedby="ngo-consent-limits-error">
              <label for="ngo-consent-limits">I understand that the programme has limited monthly capacity and that submission does not guarantee selection. <span class="req-star" aria-hidden="true">*</span></label>
            </div>
            <span class="field-error" id="ngo-consent-limits-error" role="alert" style="display:block;margin:-10px 0 14px;"></span>
          </fieldset>

          <div class="form-submit-row">
            <button type="submit" class="btn btn-primary" id="ngo-submit-btn" data-magnetic>Submit Application ${ARROW_UP_RIGHT}</button>
            <span class="form-status-note" id="ngo-form-status" role="status" aria-live="polite"></span>
          </div>
        </form>

        <div class="ngo-success-panel" id="ngo-success-panel" hidden aria-live="polite">
          <span class="mono-index" style="color:var(--accent-mint);">APPLICATION RECEIVED</span>
          <h3 class="display-md" style="margin-top:8px;">Submission Confirmed</h3>
          <p id="ngo-success-text" style="margin:10px 0 0;font-size:15px;color:var(--deep-charcoal);"></p>
          <p style="margin:10px 0 0;font-family:var(--font-mono);font-size:12px;color:var(--ink-secondary);">Reference ID: <strong id="ngo-ref-id">—</strong></p>
        </div>
      </div>
    </div>
  </section>

  <!-- 07. FREQUENTLY ASKED QUESTIONS -->
  <section class="section faq-section" id="ngo-faq">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Programme FAQ</span>
          <h2 class="display-lg">Clear answers for nonprofit applicants.</h2>
        </div>
      </div>

      <div class="faq-list reveal">
        ${NGO_IMPACT.faqs
          .map(
            (item, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-btn" aria-expanded="false" aria-controls="ngo-faq-ans-${idx}" data-accordion-trigger>
            <span>${item.q}</span>
            <span class="mono-index" style="color:var(--accent-violet);" data-accordion-sign>+</span>
          </button>
          <div class="faq-answer" id="ngo-faq-ans-${idx}" hidden>
            ${item.a}
          </div>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 08. CLOSING CTA -->
  <section class="section surface-charcoal ngo-closing-section">
    <div class="container ngo-closing-row">
      <div>
        <span class="eyebrow">NGO Data Impact Programme</span>
        <h2 class="display-lg" style="margin-top:10px;">Your mission matters. <span class="serif-accent">Let's make your data work harder for it.</span></h2>
      </div>
      <a class="btn btn-primary" href="#ngo-apply" data-magnetic>Apply for the Programme ${ARROW_UP_RIGHT}</a>
    </div>
  </section>
  `;

  return renderSinglePage({
    title: NGO_IMPACT.title,
    description: NGO_IMPACT.description,
    bodyContent,
    siteUrl,
    canonicalPath: "/ngo-impact/",
    basePrefix: "..",
    activeNav: "ngo-impact",
    extraScripts: [appScript],
    cssVersion: versions.cssVersion || "1",
    jsVersion: versions.jsVersion || "1",
    headExtra: `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
  });
}
