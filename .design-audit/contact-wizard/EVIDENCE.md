# Contact + Start a Project — evidence

## Routes
- `/contact` — black/lime typographic hero (no form, no footer)
- `/start-a-project` — three-step wizard (service → budget → details → success)

## Checks performed
- `pnpm lint` / `typecheck` / `build` — pass
- Contact @ 1672×941: title, email `hello@vordec.com`, lime circle CTA, no form/footer
- Circle navigates to `/start-a-project`
- Service chip auto-advances to budget; budget auto-advances to details
- Submit without `CONTACT_ENQUIRY_WEBHOOK_URL` keeps details + honest error (no fake success)
- Draft fields retained after failed submit
- LinkedIn omitted when `NEXT_PUBLIC_LINKEDIN_URL` unset (blocker)

## Env blockers (expected)
- `NEXT_PUBLIC_LINKEDIN_URL` — LinkedIn bottom link
- `CONTACT_ENQUIRY_WEBHOOK_URL` — enquiry delivery

## Screenshots
`.design-audit/contact-wizard/contact-1672x941.png`, `wizard-*-1672.png`, `contact-390.png`
