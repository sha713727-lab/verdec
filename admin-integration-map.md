# Admin integration map

Maps public pages → content fields → Backend API → tables → public render → verification. Authority: `rules/STACK_SELECTION.md` + Phase A inventory.

## Insights

| Public route | Source (pre-cutover) | Fields | Admin UI | API | Tables | Post-cutover render | Test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/insights` | `insightsRecordList.ts` | slug, title, summary, role, order, image, category | `/admin/cms/insights` | `GET/POST /api/v1/admin/insights` | `cms_insights`, `cms_revisions`, `media_assets` | published list adapter | list count = 5; draft hidden |
| `/insights/[slug]` | bodies + record | body sections, SEO, cover | editor + publish | `PATCH …/{id}`, `POST …/publish` | same + `slug_aliases` | `GET /api/v1/public/insights/:slug` | draft 404 anon; publish URL stable |

**Slugs:** `clear-goals-smart-systems`, `know-your-numbers`, `one-brand-every-screen`, `keep-operations-moving`, `make-complexity-clear`

## Services

| Public route | Source | Brand link | Admin | API | Tables | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `/services/technology-services` | `technologyServicesContent.ts` | Jump If Zero | CMS Services | admin/public services | `services`, `service_brand_links` | brand `jump-if-zero` |
| `/services/finance-accounting` | `financeAccountingContent.ts` | Quantara Financial | same | same | same | brand `quantara-financial` |
| `/services/truck-dispatch` | `truckDispatchContent.ts` | **unassigned** | same | same | `brand_id` null + status draft | retain public render |
| `/services/oak-rein` | `oakReinContent.ts` | Oak & Rein | same | same | same | brand `oak-rein` |
| Overlay / picker | `servicesNavItems.ts`, `servicesPickerCopy.ts` | — | CMS Sections | pages/sections | `cms_pages`, `cms_sections` | no flight booking |

## Brands (portfolio)

| Public | Source | Admin | API | Tables |
| --- | --- | --- | --- | --- |
| About brands strip | `brandsManifest.ts` (3) | `/admin/brands`, CMS Brands | `/api/v1/admin/brands`, `/public/brands` | `brands`, `media_assets` |

## Site chrome & pages

| Surface | Source | Admin CMS path | Tables |
| --- | --- | --- | --- |
| Homepage sections / FAQ | `home/` copy + FaqSection | Pages, Sections, FAQs | `cms_pages`, `cms_sections`, `cms_faqs` |
| About | about feature copy | Pages | `cms_pages` |
| How we work | `howWeWorkFlowCopy.ts` | Pages / Sections | `cms_pages`, `cms_sections` |
| Contact / enquiry | `contactPageCopy.ts` | Contact | `cms_contact_settings`; leads via CRM |
| Nav / footer | site chrome | Nav/Footer settings | `cms_nav`, `cms_footer` |
| Legal | `legalBlocks.ts`, `legalPublication.ts` | Legal | `cms_legal_docs` |
| Think Forward CTA | ThinkForwardCta copy | Sections | `cms_sections` |
| Start a project | wizard copy | Sections / Contact | `cms_sections`; inquiries → CRM |

## Operational modules

| Nav | Route | API prefix | Core tables |
| --- | --- | --- | --- |
| Overview | `/admin` | `/api/v1/admin/dashboard` | aggregates over scoped brands |
| Brands | `/admin/brands` | `/api/v1/admin/brands` | `brands`, memberships |
| Clients | `/admin/clients` | `/api/v1/admin/clients` | `clients`, engagements |
| Projects | `/admin/projects` | `/api/v1/admin/projects` | `projects`, tasks |
| Sales & CRM | `/admin/sales-leads` | `/api/v1/admin/leads` | `leads`, activities |
| Finance | `/admin/invoices` | `/api/v1/admin/invoices` | `invoices`, lines, payments |
| Employees | `/admin/employees` | `/api/v1/admin/employees` | `employees`, assignments |
| Website CMS | `/admin/cms` | `/api/v1/admin/cms/*` | CMS tables |
| Reports | `/admin/reports` | `/api/v1/admin/reports` | read aggregates |
| Settings | `/admin/settings` | `/api/v1/admin/settings` | users, roles, audit |
| Login | `/admin/login` | `/api/v1/auth/*` | `users`, `sessions` |

## Authz

Every mutating Backend op checks **operation + resource id + brand membership**. Nav hiding ≠ authorization. Roles: Owner, Brand manager, Finance, HR, Sales/delivery, Content editor (see plan §8).

## Cutover gate

1. Import dry-run + apply; second import idempotent.
2. Compare public routes/SEO/assets vs baseline inventory.
3. Switch public `server/` adapters to Backend published GETs — **no silent TS-const fallback**.
4. Rollback = adapter/feature flag switch, not DB wipe.
