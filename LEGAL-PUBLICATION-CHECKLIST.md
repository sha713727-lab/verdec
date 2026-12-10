# Legal publication checklist

Status: **not approved for public indexing**  
Gate: [`frontend/src/features/legalPages/model/legalPublication.ts`](frontend/src/features/legalPages/model/legalPublication.ts) — keep `isApproved: false` until every item below is verified and counsel has signed off. While false, Terms and Privacy emit `robots: noindex, nofollow`.

Do **not** invent registration numbers, addresses, retention periods, jurisdictions, cookie inventories, or compliance claims to clear these items.

---

## A. Implementation verification (completed in codebase audit)

| Check | Result |
| --- | --- |
| Shared `SiteHeader` on all public marketing routes including `/about` | Pass — no About-only “Say Hi / Menu” chrome |
| `/terms-and-conditions` and `/privacy-policy` routes | Pass |
| Footer Legal nav (`Terms & Conditions`, `Privacy Policy`) on every page that renders `SiteFooter` | Pass — home, about, services (+details), insights (+details), how-we-work, contact, start-a-project, both legal pages |
| Contact compact legal row | Pass — right of LinkedIn/Services band |
| Start a Project legal row below panel | Pass |
| Step 3 privacy notice with Privacy Policy link | Pass — exact notice copy in `DetailsStep` |
| Cross-links (Terms ↔ Privacy, Contact, mailto) | Pass |
| `legalPublication.isApproved` | **false** (required until Section B–D cleared) |
| Legal pages `noindex, nofollow` while unapproved | Pass |
| Sticky “On this page” TOC (desktop ≥1100px) | Pass after grid `align-items: stretch` so the TOC column matches article height |
| Mobile/tablet TOC | Pass — native `<details>` “On this page” below 1100px; section `#` anchors work |
| Smooth scroll + `aria-current="location"` on TOC | Pass — respects `prefers-reduced-motion` |
| Keyboard focus styles on legal links | Pass — lime `:focus-visible` outline |
| Fabricated entity / dates / jurisdiction in live copy | Not used — pending wording only |

Public routes checked for both legal hrefs in built HTML: `/`, `/about`, `/contact`, `/how-we-work`, `/insights`, `/insights/[slug]`, `/services`, `/services/[slug]`, `/start-a-project`, `/terms-and-conditions`, `/privacy-policy`.

---

## B. Owner / counsel facts (unresolved — required before `isApproved: true`)

- [ ] Full registered legal entity name (and trading name confirmation for VORDECH / Vordec spelling in legal instruments)
- [ ] Verified business address and country
- [ ] Registration / company number if disclosure is required in the operating jurisdiction(s)
- [ ] Approved effective date and last-updated date for Terms & Conditions
- [ ] Approved effective date and last-updated date for Privacy Policy
- [ ] Governing law and dispute forum for website terms (if any)
- [ ] Target markets and mandatory local consumer/privacy rights disclosures
- [ ] Privacy contact channel confirmation (mailbox ownership for `hello@vordec.com` or a dedicated privacy address)
- [ ] Data protection officer / representative details only if legally required
- [ ] Relevant supervisory authority and complaint wording only if applicable
- [ ] Counsel review and written approval of final Terms and Privacy text

---

## C. Technical processing map (unresolved — audit against live production)

Codebase findings as of this checklist (frontend app only). Hosting, CDN, and DNS-layer logs are **not** fully known from source alone and must be confirmed in the live environment.

### C1. Personal data collected by the product

| Source | Data | Notes |
| --- | --- | --- |
| Start a Project form (`submitProjectEnquiry`) | `fullName`, `email`, `company`, `phone`, `description`, `service`, `budgetId`, `budgetCurrency`, `source` | Client-validated; posted as JSON to server-configured webhook |
| Contact page | No form POST — `mailto:hello@vordec.com` and optional LinkedIn | Email client leaves the site |
| Analytics / advertising SDKs in `package.json` / app code | **None found** | Dependencies: Next.js, React, GSAP, matter-js only |

### C2. Form delivery endpoint

- [ ] Confirm production value of `CONTACT_ENQUIRY_WEBHOOK_URL` (server-only; see `.env.example`)
- [ ] Document recipient system (e.g. CRM, Zapier, email bridge) and its role (controller vs processor)
- [ ] Confirm TLS, access control, retention, and subprocessors for that webhook destination
- [ ] Confirm enquiry payload is **not** forwarded to analytics or ad platforms

### C3. Cookies, storage, and similar technologies

Source audit:

- No first-party `document.cookie` writes in `src/`
- No `localStorage` / `sessionStorage` usage for form PII found
- No consent manager, cookie banner, or preference center implemented
- Browser smoke on legal route: empty `document.cookie`; empty `localStorage` / `sessionStorage` keys (development production-server check)

Still unresolved for publication:

- [ ] Live host / CDN / platform cookies (e.g. edge, bot, A/B) inventory: name, provider, purpose, duration, category
- [ ] Any Next.js / hosting session or CSRF cookies in production
- [ ] Whether any optional analytics will be introduced (default: remain off until consent/choice exists if required)
- [ ] Preference control wiring **only if** a real consent manager is deployed (do not add a dead “Cookie Settings” control)

### C4. Third-party links and integrations present in UI/content

| Integration | Status | Publication need |
| --- | --- | --- |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional public env; link omitted when unset | Confirm URL and that LinkedIn’s policy is acceptable for outbound link disclosure |
| About brand outbound links (e.g. Quantara, Oakrein, JumpIfZero) | Hard-coded HTTPS hrefs | Disclose as external sites in Privacy “External links” (already covered at high level) |
| Insights body outbound references (W3C, IRS, Unsplash photo pages) | Editorial links | Not processors of enquiry PII |
| GSAP / matter-js | Client libraries, no network telemetry found in app wiring | Confirm no extra vendor beacons in production builds |

### C5. Hosting, logs, transfers, retention

- [ ] Hosting provider and regions for the frontend
- [ ] Whether server/access logs store IP, user-agent, URL, referrer, error payloads
- [ ] Staff access locations and any international transfers + safeguards
- [ ] Retention criteria for failed vs successful enquiries, backups, and logs
- [ ] Security measures that can honestly be stated (no unverified certifications)

### C6. Legal bases and rights (where required)

- [ ] Purpose-by-purpose legal basis table for enquiry and site operation
- [ ] Rights request procedure, identity verification, response timeframes
- [ ] Marketing: confirm enquiry contacts are **not** added to promotional lists (current product has no marketing send path in code)

---

## D. Commercial / service facts (if Terms claim more specificity)

- [ ] Dispatch authority / scope language matched to real contracts
- [ ] Finance & accounting regulated-activity boundaries
- [ ] Technology deliverable / acceptance process references
- [ ] Fee, deposit, cancellation, and refund terms (remain “per written agreement” until owner supplies public wording)

---

## E. Flip checklist (only after B–D)

1. Replace pending wording in `termsContent.ts` / `privacyContent.ts` with approved copy (stable section IDs unchanged).
2. Set `termsEffectiveDate`, `termsUpdatedDate`, `privacyEffectiveDate`, `privacyUpdatedDate` to approved ISO dates.
3. Set `legalPublication.isApproved` to `true` (removes noindex).
4. Re-run `pnpm typecheck`, `pnpm lint`, `pnpm build`.
5. Smoke: footer + contact + wizard links; TOC anchors; Step 3 notice; robots meta allows indexing.

Until then: **do not** set `isApproved: true`.
