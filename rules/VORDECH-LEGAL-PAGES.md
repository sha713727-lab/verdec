# Vordec — Terms & Conditions, Privacy Policy & Footer Integration

**Document type:** Strict design and implementation contract for Cursor  
**Scope:** Two new public legal pages, shared footer links, project enquiry privacy notice  
**Companion specification:** Existing Vordec Contact Page + Start a Project Wizard `design.md` (Sections 01–21)  
**Status:** UI specification is ready for implementation; legal copy is a review draft and must be verified before public launch.

> Preserve the existing Vordec visual identity and application architecture. Build two complete, readable, accessible legal pages. Do not redesign the site, invent legal facts, add services, or publish unverified policy promises. This addendum overrides only the previous prohibition on legal links in the contact-page bottom area and the previous instruction not to create legal copy. Everything else in the earlier contact/wizard specification remains binding.

## 01 — Mandatory scope

- Create `/terms-and-conditions` and `/privacy-policy` using the existing router. If canonical legal routes already exist, reuse them and update all links; do not create duplicate indexed pages. Redirect old aliases if needed.
- Exact public page names: `Terms & Conditions` and `Privacy Policy`. Policy means privacy policy for this brief; no separate refund, shipping or cookie-policy route unless verified business requirements call for one.
- Add both links to the shared footer on all public marketing and service pages. Include them on Contact and the project wizard through their compact legal rows (see Section 05). Both pages must be reachable directly, without login or completing a form.
- Retain the approved logo and existing brand spelling displayed in the site. The screenshot and prior specification say Vordec; do not globally rename to Verdec or Vordech.
- Services: Truck Dispatch, Finance & Accounting, Technology Services. No Flight Booking or travel, aviation, standalone hosting, or unsupported service categories.
- Preserve the current header, all existing footer content, page layouts, three-step wizard, form state and navigation. Do not change the global color palette or rewrite existing copy outside the new legal pages and the small privacy notice.
- No legal copy generated dynamically by AI at runtime. Store approved, versioned legal content in source-controlled files or the project's existing content system.

## 02 — Brand system and typography

Reuse existing tokens and locally loaded fonts; fallbacks below match the earlier contact-page specification. Do not add a new font dependency solely for legal pages.

```css
.legal-page {
  --legal-bg: #060606;
  --legal-heading: #FAFAFA;
  --legal-text: #E1E1E1;
  --legal-muted: #A6A6A6;
  --legal-accent: #C5F92E;
  --legal-on-accent: #080808;
  --legal-line: #303030;
  --legal-gutter: clamp(24px, 3.83vw, 76px);
  background: var(--legal-bg);
  color: var(--legal-text);
}
```

| Role | Desktop | Mobile | Treatment |
|---|---|---|---|
| Eyebrow | 14–16px | 13–14px | Medium body sans; 10px lime square |
| H1 | clamp(64px, 8vw, 136px) | clamp(42px, 10vw, 68px) | Existing condensed heavy uppercase display face, line height .88–.96 |
| Intro | 18–20px / 1.6 | 16–17px / 1.6 | Existing body face, white-gray |
| Date metadata | 14px / 1.5 | 13px / 1.5 | Muted, readable |
| Article H2 | 28–32px / 1.2 | 23–25px / 1.25 | Existing body sans, semibold, white |
| Article prose | 17–18px / 1.72 | 16px / 1.7 | Regular body sans, never ultra-condensed |
| Contents links | 15px / 1.5 | 15px / 1.5 | Medium, muted; active lime |
| Footer legal links | 14–15px | 14px | Underline on hover/focus; lime |

No gradients, illustrations, background video, legal stock photography, cards around every paragraph, glassmorphism, animated noise, marquee, or oversized body text. Keep the professional editorial look. All copy must be real selectable HTML.

## 03 — Desktop and mobile layout contract

### Header and hero

Reuse the existing header unchanged. Respect its existing sticky/fixed behavior and safe offset. At a 1672 × 941 viewport use ~64px page gutters. Hero top gap after header: 90–120px on wide desktop; 48–64px mobile. Left aligned, never centered. Eyebrow: lime square + `Legal`. H1: `TERMS & CONDITIONS` (white `TERMS &`, lime `CONDITIONS`) or `PRIVACY POLICY` (white `PRIVACY`, lime `POLICY`). Allow one line if it fits or a controlled natural wrap; no clipped letters. The normal semantic heading text remains title case if CSS uppercase is used.

Below H1, 24–32px gap, a brief intro (max 720px), then verified `Effective: [date] · Last updated: [date]`. Do not use today's date automatically or set a fictitious effective date. Then 48–64px gap and a single 1px neutral rule before the article. Hero is not viewport-height; content should begin within the first desktop viewport.

### Article grid

- Desktop >= 1100px: grid `minmax(200px, 260px) minmax(0, 760px)` with 64–100px gap, left aligned to hero grid; max wrapper width 1320px. Contents sidebar stays sticky below the existing header (header height + 24px), ends at article boundary and never covers footer. Main prose width maximum 760px or about 65–75 characters per line.
- 768–1099px: contents above article, body centered or aligned to shared gutter, no sticky rail. Mobile <= 767px: 20–24px gutters, one column, native expandable `On this page` list (or accessible existing disclosure). Opening it must not trap focus or force scroll; all links available without JavaScript via standard anchors.
- Article sections: margin-top 40–48px desktop, 32–36px mobile. Heading to paragraph 14–16px. Paragraph gap 12–16px. Bullets use normal indentation, 8px item gap. Break long URLs/email gracefully. Use `scroll-margin-top` equal to actual header offset plus 24px.
- End of article: 48px separation and thin rule, a compact link to the other legal page and `Contact us` linking to `/contact`. No large sales CTA or additional funnel. Footer follows normal document flow, not fixed.
- At 320px width, 200% zoom and short-height windows, preserve all text, links and readable line spacing. No horizontal scrolling, scroll hijacking or fixed height article containers.

### Layout outline

```text
[ EXISTING LOGO ]                         [ EXISTING NAVIGATION ]

■ Legal
TERMS & CONDITIONS                         or PRIVACY POLICY
Short introduction
Effective: ...  ·  Last updated: ...
----------------------------------------------------------------
ON THIS PAGE                 01. First section
01. First section            Readable legal text...
02. Second section
03. Third section            02. Second section
...                          Readable legal text...
                             ...
                             [Other legal page]  [Contact us]
----------------------------------------------------------------
[ EXISTING SHARED FOOTER CONTENT ]
[ Existing copyright ]            Terms & Conditions   Privacy Policy
```

## 04 — Motion and interaction

These are prescribed design timings, not measurements of a live website. Reuse existing GSAP setup if present; no new motion library just for legal pages. CSS is sufficient.

- On route entry: eyebrow, H1, intro and dates reveal via opacity 0→1 and translateY 12→0px; 360–480ms, ease-out, 50ms stagger. Do not split body copy into animated words or mask legal content. Article is visible from first render; never wait for a scroll trigger to read it.
- Sidebar active section: IntersectionObserver (or existing equivalent) maps visible headings to `aria-current="location"`; lime text and a 2px left indicator. Do not change URL on passive scrolling or push history repeatedly. Native anchor clicks update hash and scroll respecting header; direct hash load works. Use smooth scrolling only when reduced motion is not requested.
- Footer links: white/muted → lime and underline reveal, 160–200ms ease-out. Visible 2px lime focus outline with 4px offset. No magnet effect, cursor follower or animated legal text.
- Under `prefers-reduced-motion: reduce`, show all text immediately, disable transforms and smooth scrolling. No JS dependency for legal text or link access. Do not allow route transition overlays to obscure deep-linked sections.

## 05 — Footer integration (site-wide; mandatory)

Inspect the actual shared footer component and existing copyright row first. Add one semantic legal navigation area; do not replace or duplicate the full footer.

```html
<nav aria-label="Legal" class="footer-legal-links">
  <a href="/terms-and-conditions">Terms &amp; Conditions</a>
  <a href="/privacy-policy">Privacy Policy</a>
</nav>
```

Use the application's real link component/canonical routes. On desktop put the legal pair at the right of the existing copyright row, 24–32px gap; align baseline with existing copyright. Preserve current footer background, top content and logo. If there is no bottom row, append a slim row within the footer with 20–24px vertical padding and optional existing-style divider. Do not invent a copyright entity or change the existing year mechanism. Mobile: wrap naturally or place links on a separate left-aligned line below copyright, 16–20px gap and minimum 44px comfortable touch target. Use same-tab navigation, `aria-current="page"` on the current legal link, no `#` placeholders or click-only divs. No external redirect.

**Contact-page exception (explicit override of original design):** preserve the original LinkedIn/Services links at lower left and the full hero composition. Place the two legal links in the existing bottom band at lower right, aligned with existing bottom links; no new large footer block, no added separator at the reference desktop composition. On narrow screens put legal links below LinkedIn/Services in natural flow. Treat this compact band as the page's footer, not duplicate legal links in a second footer. If the 1672×941 first-view target cannot be maintained without clipping, permit a small natural scroll rather than shrinking the headline or legal hit targets.

**Start a Project exception:** include a compact shared legal row below the wizard panel, outside animated step content, without modifying button positions or adding a fourth step. Opening a legal page and returning must follow normal browser navigation; do not unexpectedly clear the wizard draft if the existing architecture supports retaining it in memory. Do not store form PII in localStorage or URLs. Do not invent a session persistence mechanism if it conflicts with privacy requirements.

If the verified cookie inventory requires a preference control, add `Cookie Settings` beside the two links and wire it to the actual consent manager; do not add a dead control. The two requested links are always mandatory regardless of cookie setup.

## 06 — Project wizard privacy notice

Step 3 only, below Description and above the action row, add the following exact visible copy:

> We'll use the information you provide to review your enquiry and respond to you. Read our Privacy Policy to learn more.

Link `Privacy Policy` to the canonical privacy page. Use 13–14px readable neutral text with underlined lime link; let the block wrap and panel expand as needed. This is a transparency notice, not a consent checkbox or acceptance of a paid contract. No mandatory marketing consent, no pre-ticked checkbox, no new service fields. Optional marketing, if actually implemented, must use separately approved disclosures and controls. Verify submission backend and recipient before launch. Never send names, emails, phone numbers, project descriptions, or form values to analytics/advertising platforms. Budget selections are estimates, not payments or binding quotes.

## 07 — Content configuration and publication gate

All square-bracket fields below are owner-review placeholders, not final public copy. Do not publish placeholders, invent addresses/registration numbers, or claim legal compliance/certifications. Implement pages in local/staging preview until facts and legal copy are approved. Production build/release must fail or be held if required fields are unresolved; do not solve this by shipping broken footer links.

Obtain the following from the business owner and technical team:

| Item | Required verification |
|---|---|
| Legal operator | Full registered legal name, trading name Vordec, country, business address, registration details if disclosure required |
| Contact | Approved business email and privacy-request channel; `hello@vordec.com` is from the reference, not verified mailbox ownership |
| Dates | Actual approved effective and revision dates for both pages |
| Jurisdiction | Contract governing law and dispute venue if selected, target markets, mandatory local rights and privacy laws |
| Service role | Dispatch scope/authority, finance/accounting scope and credentials, technology deliverables, separate contracts |
| Commercial terms | Actual fees, deposits, currencies, cancellation/refund terms, payment channels and ownership terms in service agreements |
| Processing map | Form endpoint, CRM/email, hosting, support providers, actual log data, access roles, marketing/tracking, recipients and controller/processor roles |
| Privacy specifics | Actual legal bases where required, retention schedules or criteria, processing/storage countries and transfer safeguards, rights request procedure and relevant regulator |
| Cookies | Names, providers, purposes, duration, categories, consent/exemption basis and controls actually used |
| Security | Actual technical and organizational controls; avoid unverifiable encryption, certification, compliance or security guarantees |

Do not assume Canada, Pakistan, UK, US or EU law applies based on currency, visitors or a prior unrelated project. The draft is for a B2B enquiry website, not an ecommerce checkout or a substitute for signed service agreements. A qualified lawyer familiar with the actual jurisdictions and services should approve the final text.

---

## 08 — TERMS & CONDITIONS: public page copy (review draft)

**Page title:** Terms & Conditions  
**Intro:** These terms explain how you may use our website and how enquiries for Vordec's business services are handled.  
**Effective:** [Approved effective date]  
**Last updated:** [Approved revision date]

### 01. About these terms {#about-these-terms}

This website is operated by [Full legal entity name], trading as Vordec ("Vordec", "we", "us" or "our"), located at [Verified business address and country]. These Terms & Conditions govern your use of this website and your interactions with us through its enquiry channels.

By using the website, you agree to these website terms to the extent permitted by applicable law. If you do not agree, please discontinue use. These terms do not replace any separate written agreement for services. Nothing in them restricts rights that cannot lawfully be excluded or waived.

### 02. Our services {#our-services}

Vordec provides business support through three divisions: Truck Dispatch, Finance & Accounting, and Technology Services. The website describes our general capabilities. Actual service availability, deliverables, responsibilities, timelines and fees are subject to assessment and a separate written agreement.

For truck dispatch, the scope of any dispatch assistance, carrier responsibilities and authority to act will be defined in the applicable service agreement. We do not guarantee loads, freight rates, revenue or carrier performance. For finance and accounting, the exact engagement and any professional qualifications or regulated activities must be expressly confirmed before work begins. General website information is not individualized tax, legal or investment advice. For technology services, the agreed specification, third-party dependencies, deliverables and acceptance process will govern the work.

### 03. Project enquiries and quotations {#project-enquiries}

You may contact us or use the Start a Project form to select a service, indicate a budget and share details about your requirements. Please provide accurate information and ensure you have authority to share it. Do not submit confidential client records, payment card details, login credentials or other sensitive material through the general enquiry form.

Submitting an enquiry does not create a service contract, reserve capacity, confirm a quotation or require payment. Budget ranges on the website are indicative only. A binding engagement requires a separately agreed written proposal, statement of work or service agreement. We may request additional information before confirming whether we can take on a project.

### 04. Fees, payment and cancellation {#fees-and-payment}

Fees, taxes where applicable, billing currency, invoicing schedules, deposits, payment deadlines and any third-party costs will be set out in the relevant service agreement or quotation accepted by both parties.

Cancellation, termination, refunds and any charges for work already completed will be governed by the applicable agreement and mandatory legal requirements. No website budget selection or enquiry submission constitutes a payment or acceptance of a non-refundable charge.

### 05. Client responsibilities {#client-responsibilities}

If you engage our services, you are responsible for supplying accurate information, obtaining necessary permissions, providing agreed access and responding to reasonable requests needed to perform the work. The allocation of operational, regulatory, reporting and other responsibilities will be set out in the written engagement. Delays or incomplete information may affect the agreed schedule, subject to that agreement.

### 06. Acceptable website use {#acceptable-use}

You must not use this website to conduct unlawful activity, impersonate another person or business, submit fraudulent or malicious material, attempt unauthorized access, disrupt the website, introduce harmful code or collect information in a way that violates applicable law or others' rights. You must not use our enquiry channels to send unsolicited spam or information you are not authorized to disclose.

We may take reasonable steps to protect the website, its users and our systems from misuse, including restricting abusive access where appropriate and lawful.

### 07. Intellectual property {#intellectual-property}

The Vordec name, brand assets, website design, text and other website materials are owned by Vordec or used with permission from their respective rights holders. You may view and use the website for legitimate informational and enquiry purposes. You may not reproduce, distribute or commercially exploit protected materials without authorization, except as permitted by law.

Ownership, licensing and permitted use of project deliverables, client materials, third-party software and pre-existing intellectual property will be addressed in the relevant service agreement. Submitting an enquiry does not transfer ownership of your material to us.

### 08. Confidentiality and privacy {#confidentiality-and-privacy}

Our Privacy Policy explains how personal information associated with website use and project enquiries is handled. Confidential business information and any special data-processing obligations for an engagement should be addressed in the applicable service agreement, confidentiality agreement or data-processing agreement. Do not send sensitive information through the general website enquiry form.

### 09. Third-party websites and services {#third-party-services}

The website may link to external websites or refer to third-party tools. These providers operate under their own terms and policies. A link does not mean we control or endorse all content or practices of that provider. Responsibilities for third-party tools used in a paid engagement will be defined in the relevant agreement.

### 10. Website availability and information {#website-availability}

We aim to keep our website useful and accurate, but general website content may change and the website may occasionally be unavailable or contain errors. Examples, service descriptions and indicative figures do not guarantee a specific commercial outcome. Please obtain written confirmation of the scope and terms relevant to your project before relying on them for a business decision.

### 11. Liability and legal rights {#liability}

To the extent permitted by applicable law, Vordec is not responsible for losses caused by unauthorized use of the website, reliance on general website information instead of an agreed professional engagement, or events outside our reasonable control. Any service-specific warranties, allocation of risk and liability limits must be addressed in the applicable written agreement.

Nothing in these terms excludes or limits liability where doing so is prohibited by law, or overrides mandatory rights or remedies available to you. [Insert any additional jurisdiction-specific liability provisions only after legal approval.]

### 12. Changes to these terms {#changes-to-terms}

We may update these website terms to reflect changes in our website, services or legal obligations. The updated version will identify its effective or revision date. Where notice is required, we will provide it as applicable. Changes to these website terms do not unilaterally amend an existing signed service agreement.

### 13. Governing law and disputes {#governing-law}

If you have a concern about the website or an enquiry, please contact us so we can attempt to resolve it. Disputes arising under these website terms are subject to [Approved governing law and dispute forum, if applicable], without prejudice to any mandatory jurisdiction or legal rights. Disputes concerning a paid engagement are governed by the relevant service agreement and applicable law.

### 14. Contact us {#contact-terms}

For questions about these Terms & Conditions, please contact:

[Full legal entity name], trading as Vordec  
[Verified business address]  
Email: [Verified business email]

You may also contact us through our Contact page.

---

## 09 — PRIVACY POLICY: public page copy (review draft)

**Page title:** Privacy Policy  
**Intro:** This policy explains how Vordec handles personal information when you visit our website, contact us or submit a project enquiry.  
**Effective:** [Approved effective date]  
**Last updated:** [Approved revision date]

### 01. Who we are {#who-we-are}

[Full legal entity name], trading as Vordec, operates this website. Our business address is [Verified business address and country]. For personal information collected for our own website and enquiry purposes, [Confirm the responsible legal entity and its privacy role]. You can reach us at [Verified privacy contact email].

This policy covers website visitors, prospective clients and people who communicate with us about our services. If we process personal information on behalf of a client during an engagement, the applicable contract and any data-processing terms will govern that processing. This website policy does not replace those terms.

### 02. Information you provide {#information-you-provide}

When you contact us or submit the Start a Project form, you may provide:

- Your full name and email address.
- Company name and phone number, if supplied.
- Selected service, indicative budget range and budget currency.
- Project description and other information you choose to include in your communications.

We use this information to understand your requirements and respond to you. Providing information is voluntary, but without sufficient contact and project details we may be unable to respond or assess the enquiry. Please do not include payment card details, passwords, government identification numbers, sensitive personal records or confidential third-party records in the general enquiry form.

### 03. Information collected through the website {#website-information}

[Insert verified description of automatically collected technical information, including whether server/security logs contain IP addresses, device/browser information, timestamps, requested pages, referrers and error events. Identify data source and purpose. Remove categories not collected. Identify any other sources, including referrals or business directories, if actually used and covered by this notice.]

### 04. How we use information {#how-we-use-information}

We handle information submitted through our enquiry channels to review your request, communicate with you, assess whether our services meet your needs and prepare a proposal where appropriate. If an engagement proceeds, information may also be used to arrange and administer the agreed services, subject to the applicable agreement and privacy disclosures.

[Confirm other actual purposes, such as website security, troubleshooting, administration, legal recordkeeping or marketing. Include only purposes that are genuinely carried out. Do not add advertising/remarketing purposes by default.]

### 05. Reasons for processing {#reasons-for-processing}

Where the law requires a legal basis for handling personal information, we rely on the basis appropriate to the specific purpose and circumstances. [Insert verified purpose-by-purpose legal basis table where required; identify relevant legitimate interests, contractual/pre-contractual necessity, specific legal obligations or consent only where applicable. For business contacts acting for an organization, do not automatically assume contractual necessity applies to the individual. Explain any required information and consequences of not providing it.]

Where processing relies on consent, you may withdraw that consent using the relevant preference control or by contacting us, without affecting processing that was lawful before withdrawal.

### 06. Who we share information with {#information-sharing}

[Describe actual internal access and external recipient categories, such as the verified hosting provider, email provider, CRM, security or IT support provider and professional advisers, if used. Explain their purpose and roles. Include legally required disclosures and any business transfers only if relevant and approved. Disclose actual sale/sharing for targeted advertising or other purposes if applicable; do not insert an unsupported "we never sell data" claim.]

We do not require you to submit client financial records or other sensitive project information through this general enquiry form. Any additional information required for a service engagement should be exchanged through an agreed appropriate channel.

### 07. Cookies and similar technologies {#cookies}

Cookies and similar technologies can support website features, security, preferences and, where used, measurement or advertising. [Insert actual cookie/storage inventory and purpose, provider, duration, category and choice mechanism. State whether any optional analytics or advertising technology is used. Link to a functioning preference control where applicable.]

Where your consent is required for a particular technology, you can choose whether to allow it and change your choice through [Verified preference mechanism]. You may also manage cookies using your browser settings; some essential website features may not function if their required storage is disabled.

### 08. International processing {#international-processing}

[State the actual countries or regions where information is hosted, accessed or transferred, including by staff and providers. Where required, identify the transfer mechanism, safeguards and how a copy or further information can be obtained. If no international transfer occurs, use accurate wording reflecting the verified processing map.]

### 09. How long information is kept {#retention}

[Insert actual retention periods or meaningful retention criteria for enquiries that do not proceed, client correspondence, technical/security logs, cookies, backups and any other applicable categories. Explain applicable recordkeeping requirements and what happens when retention ends. Do not invent a universal 30/90-day or multi-year period.]

### 10. Protecting information {#information-security}

[Insert accurate high-level description of verified security measures appropriate for the data collected, including access restrictions, secure transmission, storage controls and incident procedures where actually in place. Avoid claims of absolute security or unverified certifications.]

No method of transmitting or storing information can be guaranteed completely secure. Please contact us if you believe information you have shared through the website may have been exposed or misused.

### 11. Your privacy rights and choices {#privacy-rights}

Depending on the laws that apply to your information and the circumstances, you may have rights to request access to personal information, correction, deletion, restriction of processing, portability or objection to certain processing. Where consent is the basis for processing, you may be able to withdraw it. Where applicable, you may also have the right to opt out of certain uses of information or lodge a complaint with a competent supervisory authority.

To exercise an applicable right, contact [Verified privacy contact email]. We may need to verify your identity and assess your request under applicable law. [Insert required local disclosures, request methods, response timeframes, relevant authority details, appeal rights and any separately prominent objection/opt-out notice. Do not imply that all listed rights apply everywhere.]

### 12. Marketing communications {#marketing}

An enquiry is not a request to receive unrelated promotional communications. We may respond to your enquiry and send communications needed to discuss it. [If promotional communications are actually sent, explain the verified basis, preferences, opt-out process and any tracking. Otherwise omit this bracketed sentence and confirm that the system does not add enquiry contacts to marketing lists.]

### 13. Children's information {#children}

This website is intended for business enquiries rather than use by children. If you believe a child has submitted personal information through our website, please contact us so we can review the situation and take appropriate action in accordance with applicable law. [Add any verified jurisdiction-specific age or parental consent requirements if relevant.]

### 14. External links {#external-links}

Our website may contain links to third-party websites, including business or social platforms. Their handling of personal information is governed by their own privacy policies. Please review the relevant provider's policy before sharing information through its website.

### 15. Changes to this policy {#policy-changes}

We may revise this Privacy Policy when our website, processing activities or applicable requirements change. The effective and last-updated dates will identify the approved version. We will provide any additional notice or obtain consent where required by law.

### 16. Contact and complaints {#contact-privacy}

If you have questions about this policy or how your information is handled, or wish to exercise an applicable privacy right, please contact:

[Full legal entity name], trading as Vordec  
[Verified business address]  
Privacy email: [Verified privacy contact email]  
[Data protection officer/representative details if legally required]  
[Relevant supervisory authority and complaint details if applicable]

---

## 10 — Rendering, SEO and data handling

- Render sections 08 and 09 as public content only after approval, not the developer instructions, bracket annotations, Markdown heading IDs or review checklist. Explicitly assign stable anchor IDs from the spec, via safe Markdown parsing or structured content. Render all sections and generate contents from the actual headings; do not hard-code divergent sidebar text.
- One H1 per page, semantic H2 per numbered section, `<main>`, `<article>`, `<nav aria-label="On this page">`, `<footer>`, skip link and existing site landmarks. Ensure links distinguishable without color alone. Actual date metadata as `<time datetime="YYYY-MM-DD">` when dates are known.
- Link the Privacy Policy text in Terms to `/privacy-policy`; cross-link Terms on Privacy only in the end-of-article navigation; Contact to `/contact`; verified email to `mailto:`. Do not link placeholder addresses.
- Titles: `Terms & Conditions | Vordec`, `Privacy Policy | Vordec`. Descriptions: `Read Vordec's website terms, service enquiry conditions and responsibilities.` and `Learn how Vordec handles personal information, project enquiries and privacy choices.` Use actual canonical origin, include approved routes in sitemap, index normally after approval. Staging must be protected or noindexed. No fake company schema, no FAQ schema for unapproved copy.
- Audit real network requests and cookies/storage before approving privacy content. Do not enable new analytics or marketing tags on these pages. Use consent controls if required by verified laws and implementation; do not treat a footer link as consent. As a conservative default, keep optional tracking off until an appropriate consent/choice is established; verify actual exceptions and rules for applicable jurisdictions. If preferences exist, declining and later changing them must be straightforward and effective.
- Retain existing enquiry server validation, rate limiting and appropriate security. Do not expose private credentials, add form payloads to tracking, or pretend form submissions work without a real backend. Do not add an e-commerce checkout or payment collection.

## 11 — Mandatory acceptance checks

- [ ] Both legal routes render approved full copy and use the existing header and brand tokens. No flight/travel services, unverified claims, placeholders, wrong logo or naming changes.
- [ ] Every public marketing/service page footer contains both links. Contact keeps original hero, left social/services links and compact legal links on right or stacked mobile. Wizard includes legal links below panel and the Step 3 privacy notice.
- [ ] All links work with keyboard, mouse and touch; direct URL loads and refresh succeed, browser Back works, no dead hrefs, correct canonical redirects if needed. Current legal link marked appropriately.
- [ ] At 1672×941, 1440×900, 1024×768, 768×1024, 390×844 and 320px width, compare visual screenshots; article line length, sidebar, header offsets, footer, long text and mobile wrapping pass. At 200% zoom no clipped content.
- [ ] Contents anchors resolve, focus visible, reduced motion respected, no hidden paragraphs when JavaScript fails, no duplicate footer/header.
- [ ] Policy matches actual data collection, purposes, legal bases where required, storage, providers, transfer safeguards, retention, rights and cookies; tested tracking behavior aligns with approved disclosure.
- [ ] Legal entity, contact, dates, applicable jurisdiction, commercial terms and policy review all signed off. No public deployment while required facts are missing.
- [ ] Existing contact and three-step project flow regression-tested; no changed service options/budget flow, no broken submissions, no additional mandatory consent, no PII in analytics/URLs/logs.

## 12 — Cursor execution directive

1. Inspect existing routing, layout, header/footer, tokens, typography and contact/wizard components; record actual paths before editing.
2. Create two reusable legal-page instances and approved content configuration. Implement responsive editorial layout and accessible contents navigation. Do not install unnecessary dependencies.
3. Integrate legal links in shared footer and compact contact/wizard variants; add Step 3 privacy notice. Do not redesign other content.
4. Inspect actual backend, cookies and tracking; report missing information rather than filling it with guesses. Keep legal copy in staging until approval. Verify metadata and route links.
5. Run existing lint/typecheck/build and actual visual/functional tests. Deliver changed-file list, screenshots desktop/mobile, link coverage, test results and unresolved legal/data facts. Do not claim tests passed unless executed.

## 13 — Review references (developer/owner only; not public page copy)

The following regulator resources were consulted for privacy notice completeness and cookie transparency. They are UK-specific references, not a determination that UK law applies to Vordec; the ICO notes some guidance is under review. Verify the actual laws and current guidance for the company's jurisdictions before launch.

- ICO, What privacy information should we provide? https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/
- ICO, Right to be informed: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/
- ICO, How do we manage consent in practice? https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-manage-consent-in-practice/

**Final binding directive:** implement the two legal pages in the current Vordec system, expose Terms & Conditions and Privacy Policy in every public footer, add the enquiry privacy notice, preserve all existing approved designs and functionality, and resolve all legal and processing facts before publication. No generic template redesign or fictional policy details.
