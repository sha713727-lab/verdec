# Public content inventory (Phase A)

Checksums are content fingerprints for import ledger `source_key` mapping. Generated from repository sources on 2026-12-08.

## Insights (5)

| id | slug | role | cover |
| --- | --- | --- | --- |
| feature | clear-goals-smart-systems | featured | `/assets/insights/insights-feature-systems.jpg` |
| finance | know-your-numbers | index | (record image) |
| brand | one-brand-every-screen | index | (record image) |
| dispatch | keep-operations-moving | index | (record image) |
| technology | make-complexity-clear | index | (record image) |

Sources: `frontend/src/features/insights/model/insightsRecordList.ts` + `body*.ts`.

## Services (4 detail + chrome)

| slug | content module | brand status |
| --- | --- | --- |
| technology-services | `technologyServicesContent.ts` | jump-if-zero |
| finance-accounting | `financeAccountingContent.ts` | quantara-financial |
| truck-dispatch | `truckDispatchContent.ts` | **unassigned** |
| oak-rein | `oakReinContent.ts` | oak-rein |

Nav/picker: `servicesNavItems.ts`, `servicesPickerCopy.ts`. **Flight booking: absent / excluded.**

## Brands (3)

| id | name | href |
| --- | --- | --- |
| quantara-financial | Quantara Financial | https://quantarafinancial.info/ |
| oak-rein | Oak & Rein | https://oakrein.com/ |
| jump-if-zero | Jump If Zero | https://jumpifzero.com/ |

Logos under `frontend/public/images/brands/`.

## Site chrome

- Homepage / FAQ / footer / Think Forward — `frontend/src/features/home/`
- About — `frontend/src/features/about/`
- How we work — `frontend/src/features/howWeWork/`
- Contact — `frontend/src/features/contactPage/`
- Legal — `frontend/src/features/legalPages/`
- Start a project — `frontend/src/features/startProject/`
- Media — `frontend/public/` (URLs must stay stable on import)

## Baseline route checklist (screenshot targets)

`/`, `/about`, `/how-we-work`, `/contact`, `/insights`, five insight slugs, four service detail routes, `/terms`, `/privacy`, `/start-a-project` (if present). Admin visual authority: `rules/admin/references/approved-admin-ui.png`.

## Blockers

- No `DATABASE_URL` — live migrate/import deferred.
- Dispatch brand name not approved — keep unassigned link.
