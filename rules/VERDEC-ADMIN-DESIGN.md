# VERDEC — Corporate Admin Portal
## STRICT DESIGN + CMS + BACKEND + POSTGRESQL IMPLEMENTATION CONTRACT

**Revision:** 1.0 | **Date:** 8 December 2026 | **Status:** Approved visual direction; implementation specification, not completed software.

**Binding visual reference:** `references/approved-admin-ui.png` (the approved clean nine-screen desktop concept). Use this image as the design authority for the admin only. The public website is not being redesigned. The image is a visual reference, not a source of real data, logos, identities, or financial information.

**Delivery:** Implement in the existing Verdec repository. Do not deliver only an admin shell, static screenshot, design plan, schema, or mock API. Complete the working UI, authorized backend, PostgreSQL initialization, migration/import, public CMS rendering and tests described below.

## 1. Authority and mandatory repository preflight

Before modifying code, recursively inspect the repository and applicable instructions. Locate the actual paths (case-sensitive); the names below are known from earlier project rule documents, but current repository versions control.

- `Rules/` or `rules/`, all applicable `AGENTS.md`, `.cursor/rules/`, `.cursorrules`, and nested instructions.
- `Rules/STACK_SELECTION.md`; `NEXTJS_FRONTEND_PRODUCTION_RULES.md`; `NODEJS_POSTGRESQL_BACKEND_PRODUCTION_RULES.md`; `BACKEND_DATABASE_PRODUCTION_RULES.md`; `ADMIN_CONTENT_BACKEND_IMPLEMENTATION.md`; `FRONTEND_BACKEND_POSTGRESQL_INTEGRATION_DESIGN.md`, wherever present.
- Existing approved public design specifications, especially Insights design, brand manifest and legal publication configuration.
- Frontend/backend manifests and lockfiles, runtime versions, database/schema/migrations, seed/import scripts, auth, media storage, environment examples, deployment configuration, and tests.

The latest applicable project rules take precedence over suggested implementation details here. Preserve the approved UI and requirements unless an actual rule conflict prevents them. Do not weaken rules, replace working infrastructure, or invent missing credentials. If two instructions conflict, document the exact file and clause, resolve using repository authority/version, and continue unaffected work. If an instruction file is missing, report it, not a fabricated substitute. Read version-matched official documentation as required by the repository rules.

Produce an implementation inventory before writes: actual route, component, source record/asset, owning API/use case, target table/field, access scope, cache/refresh behavior and test. Inspect the real public and admin route trees and all content sources, including JSON, TS manifests, MD/MDX, local images, existing DB and external references. Preserve user changes in the working tree. Do not use JZ's production database, credentials, employees, content or records as Verdec data.

The supplied approved mockup and saved rules were available during preparation of this specification; the live Verdec repository, its current Rules folder, database connectivity and deployment environment were not. The coding agent must verify these on site. No actual migration has been run by this document.

## 2. Business model and fixed scope

Verdec is the parent corporation; a brand is an operating business or portfolio entity. A service is a public offering delivered by a specific operating brand. A brand is not automatically a service, department, separate legal entity or authenticated portal. A department is an organizational unit and may be associated with a brand. Keep these concepts separate.

| Public offering | Operating brand | Existing public route / behavior |
| --- | --- | --- |
| Technology services | Jump If Zero | `/services/technology-services`; preserve verified JZ website reference |
| Finance & accounting | Quantara Financial | `/services/finance-accounting`; preserve verified Quantara website reference |
| Truck dispatch | Actual dispatch brand from repository / owner-approved configuration | `/services/truck-dispatch`; do not invent brand name or domain |
| Equestrian products | Oak & Rein | Brand/portfolio listing; preserve verified outbound link; no new public service route merely because the brand exists |

Preserve existing exact brand display names, logo assets, descriptions, slugs and external links from the current manifest or database. In previous planning, JZ, Quantara and Oak & Rein were known brands; confirm real records from the repository before importing. Never use icons drawn by the mockup as approved logos. If the dispatch brand is not identified, persist an explicit unassigned mapping/draft configuration for administrative resolution without publishing a fabricated brand; retain the existing approved public dispatch route and content. A newly published/modified service assignment requires a valid active operating brand. Do not hide the existing live dispatch service just to satisfy the new constraint; stage resolution and retain its prior rendering until migration is verified. Do not present a guessed external link. Do not infer legal ownership from brand names alone.

**Flight booking is excluded.** Do not create flight booking services, routes, CMS records, mock data, UI menu items or links for Verdec. Preserve unrelated historic data only as required by retention and existing production records; never republish obsolete content. Do not reintroduce a web-hosting service route removed/remapped in prior approved planning. Do not alter unrelated JZ portfolio history.

Default scope: one protected Verdec admin application; corporate overview plus authorized brand views. Existing brand websites remain independent; no replacement or cross-site write access unless separately approved. Brand links are outbound references, not integrations. Client/employee self-service portals, external accounting/payment/telephony integrations, automatic payroll disbursement, and e-commerce order/inventory management are not implied by the approved nine screens. Build the internal records and controls defined below; do not introduce unapproved third-party workflows.

## 3. Visual contract — strict fidelity to approved image

The design is clean, quiet, practical, desktop-first, and intentionally NOT an overly decorative ERP. All nine pages use one shared shell. Do not copy earlier busy mockups, JZ olive/amber theme, giant banners, excessive charts, gradients, glassmorphism, noisy shadows, photographic admin cards, oversized icons, or a new logo.

Use existing Verdec brand assets and tokens as authority. The following are proposed admin-specific fallback values matched approximately to the approved image, not measured public tokens. If existing equivalents exist, reuse them; document final values in one token module. Do not change public CSS or typography.

```css
--admin-sidebar: #111F2C;
--admin-sidebar-text: #E6EBEF;
--admin-sidebar-muted: #A7B2BD;
--admin-sidebar-active: #465D35;
--admin-background: #F7F8F9;
--admin-surface: #FFFFFF;
--admin-text: #141C25;
--admin-muted: #606A75;
--admin-border: #E3E7EB;
--admin-primary: #405B33;
--admin-primary-hover: #32492A;
--admin-lime: #C9F34C;
--admin-focus: #6E943C;
--admin-radius: 10px;
```

Lime is a restrained highlight, not a large background color. Use navy shell, white/light gray workspace, olive-green primary actions and active states as shown. Status colors: muted green active/paid, amber pending/review, muted red overdue/error, blue in progress, gray inactive/draft. All include text labels; no color-only meaning. Maintain readable contrast (WCAG AA target) and visible keyboard focus. Do not reuse public giant editorial heading sizes in admin. Use existing clean sans family; if unavailable use system sans. No new font download or public font replacement solely for admin.

### 3.1 Dimensions and responsiveness

| Element | Desktop target |
| --- | --- |
| Canvas | Full viewport; no centered outer marketing-site max-width; evaluate 1440×900 and 1920×1080 |
| Sidebar | 236–248px expanded; 64px collapsed optional; fixed/sticky within app shell, independent scrolling, pinned profile/footer if needed |
| Topbar | 64px, light surface with bottom border; search left, notification and account controls right |
| Main padding | 28–32px desktop, 20–24px tablet, 16px mobile |
| Page title | 28–32px / 1.2, semibold; short 13–14px muted subtitle below |
| Cards and tables | 10–12px radius; 1px border; no large shadows; 16–24px padding; 16–20px grid gap |
| Buttons | 36–40px height desktop, 44px mobile hit target; 8px radius; one primary CTA per page |
| Tables | 40–44px header; 52–60px rows; 13–14px text; subtle dividers; left-aligned names; right-align amounts; stable actions |
| Search/filter | 38–40px control height, neutral borders; focus ring only when focused |

Use a 4/2/1 KPI grid at desktop/tablet/mobile. Dashboard charts 2:1 or roughly 60:40; stack at narrow widths. Brand and CMS cards 2 or 3 columns depending on module, collapse to one. At <1024px use compact/collapsible sidebar; at <768px use accessible drawer, no page-wide horizontal overflow; tables may scroll locally, with accessible labels and actions. Preserve one readable row per entity; don't turn all admin lists into decorative cards. Header remains usable on small screens. Prefer CSS grid/flex and existing primitives.

### 3.2 Interaction rules

Hover: 120–180ms subtle background/border change. Drawer/dialog transition: 160–220ms opacity and small translation. No parallax, entrance sequences, GSAP, chart loops or scroll-jacking in admin. Preserve reduced-motion support. Keep public GSAP/scroll animations unchanged. Accessible dialogs trap focus, return focus to trigger, close via Escape when safe; destructive actions confirm with entity name and consequence. Forms keep user input on error, warn about unsaved changes, disable duplicate submits while pending and report actual committed success. Use skeletons, not indefinite spinner; errors show retry and safe message. True empty states show relevant creation action; authorization and database failures are never empty states. No placeholder controls, nonfunctional menus, or fake notification bell: implement authorized notifications for actual events or omit that control until available and disclose.

## 4. Shared shell and information architecture

Sidebar exact primary order from approved concept: **Overview, Brands, Clients, Projects, Sales & CRM, Finance, Employees, Website CMS, Reports, Settings**. Use consistent outline icons; current row uses subdued green background with white text; children appear only in expanded group where needed. Logo at top; corporate workspace selector (All brands / permitted brand) in sidebar or compact header without adding clutter; keep choice across navigation and enforce it server-side. Topbar global search covers authorized brands, clients, projects, leads, and CMS records; show grouped results, keyboard navigation, sensible limits and no sensitive snippets. Account menu includes profile/security and sign out. Breadcrumb optional on detail/edit pages only. No duplicative top-level routes for every submodule.

Logical route targets below are proposed admin contracts. Retain existing working routes and aliases when present; use an explicit compatibility map rather than duplicate screens. Public routes never change as a side effect.

| Primary destination | Proposed route | Nested areas |
| --- | --- | --- |
| Overview | `/admin` | Corporate dashboard, selected brand dashboard |
| Brands | `/admin/brands` | Brand detail, service relationships, managers |
| Clients | `/admin/clients` | Client detail, notes, messages, files |
| Projects | `/admin/projects` | Project detail, tasks, deliverables |
| Sales & CRM | `/admin/sales-leads` | Lead list/board, activities, follow-ups, inquiries/callbacks, sales records |
| Finance | `/admin/invoices` | Invoices, payments, expenses, finance summary |
| Employees | `/admin/employees` | Directory, attendance, leaves, salary slips, payroll, documents |
| Website CMS | `/admin/cms` | Pages, services, brands, insights, portfolio, site sections, public team, FAQs, contact, media, legal |
| Reports | `/admin/reports` | Authorized corporate/brand reporting |
| Settings | `/admin/settings` | Profile, corporate settings, users, roles, audit logs, security |

All route segments are authenticated, except actual existing login/reset flows; no indexing, no public sitemap entries. Role-based navigation is a convenience, not authorization. Keep the context switch accessible and display scope clearly on every record list, export, summary and edit.

## 5. Page-by-page specification

### 5.1 Corporate Overview — reference tile 01

Page heading `Corporate Overview`; subtitle `Your businesses, performance and operations at a glance.` Date range top right. Four KPI cards in one row: Total revenue, Active brands, Total clients, Projects. Neutral cards, small icon, metric, period comparison only when comparable. Below: large revenue trend chart left and brand performance right (horizontal bars with labels and values). No cluttered quick action tiles or giant hero. Optional below-fold compact recent activity and pending approvals only if real events exist. Click-through metrics navigate with matching filters. Revenue definition, recognition basis, timezone, period, currency and scope must be explicit. If FX conversion is not configured, show totals grouped by currency, not a fake consolidated amount. Do not use screenshot totals or percentages. If no comparison period, show `Not available` rather than fabricated growth. Show real 0 only on a successful empty query.

### 5.2 Brands — reference tile 02

Heading `Brands`; right `+ Add Brand`. Two-column grid: actual logo/neutral initial fallback, name, business category, Active/Inactive badge, chevron. No large photographs or financial charts in each card. Brand detail tabs: Overview, Services, People, Clients/Projects, Finance, Website reference. Edit fields: display name, slug, category, approved logo asset, summary, website URL, visibility, operating status, display order, assigned managers; separate optional legal-entity relation where verified. Validate outbound HTTPS links and safe navigation; do not invent URLs. Archive requires impact check for published services and active records. Brand admin permissions cannot be elevated by assigning a different brand ID in a request. A brand's public content is editable through the same canonical record, not duplicated in CMS. Keep operational visibility distinct from public publication state.

### 5.3 Projects — reference tile 03

Heading `Projects`, `+ New Project`; brand pills (All Projects + actual permitted brands) and optional status/search on same row. Table columns: Project, Brand, Client, Status, Progress, Actions. Detail shows dates, manager, scope, tasks, deliverables and activity. Form: brand, client (compatible relationship), project name, description, dates, assignee, status. Progress computed from an explicit policy, e.g., completed eligible tasks / total tasks, otherwise `Not available` or an explicit approved manual value with history. Status transitions validated; protect historical records; archive not hard delete where referenced. Optional recurring service engagements represented accurately rather than forcing fake deliverable progress.

### 5.4 Clients — reference tile 04

Heading `Clients`, `+ Add Client`; search and brand filter. Table: client name, brand, contact, status, actions. Detail: company, authorized contacts, brand relationships, projects, invoices, messages, files, activity. Form uses name, contact details, approved brand assignment, status, notes, optional business details. A client may have multiple brand engagements; use a relationship table and prevent accidental disclosure across brands. Corporate scope sees only authorized combined results; no duplicate counting across relationships. Validate emails/phones as applicable; no arbitrary required fields. Provide archive/restore only if consistent with retention policy and data relations.

### 5.5 Finance / Invoices — reference tile 05

Heading `Invoices`, `+ Create Invoice`; All/Paid/Pending/Overdue tabs, brand and date filter as necessary. Table: invoice number, client, brand, amount with currency, status, date, action menu. Form: issuer identity (verified legal entity and brand), client billing snapshot, issue/due dates, currency, line items quantity/rate/tax/discount, notes and terms. Backend computes exact totals and issues unique invoice numbers within configured numbering scope transactionally. Draft edit, issue, view, download/print, record payment, void/credit as appropriate. Partial payments and overpayment rules explicit; paid state derives from accepted payment allocations, not UI toggles. Overdue calculated from outstanding due date, not a manually inconsistent flag. Historical issued documents immutable except allowed corrections with an audit trail; no casual delete. Preserve prior document snapshots when contact/brand data changes. Generate clean PDF/print layout with existing approved logo and real issuer details; do not invent legal identity. Payment provider integration and automatic tax compliance are not assumed. Expenses record brand, date, vendor, category, amount/currency, evidence and approval status. Finance report distinguishes invoiced, collected, expenses and net measures; no unapproved accounting recognition policy. Expense/payroll aggregation avoids double counting.

### 5.6 Employees — reference tile 06

Heading `Employees`, `+ Add Employee`; search, brand and department filters. Table: Employee, Role, Brand, Status, Actions. Detail: profile, department, brand assignments, work status, joining date, permitted documents, attendance, leaves, salary slips. Separate employment record from login/account and public team profile. Support multi-brand allocations with explicit effective dates, not duplicated employee identities. Attendance/leave records include timezone/date policy; approvals restricted. Payroll tab: pay period, currency, base, allowances, deductions, net amount, status and salary slip export; server computes totals, unique run per configured pay period/scope, no duplicate issuance, no funds transfer. Use exact amounts and preserve issued snapshots. Restrict payroll/sensitive documents even from ordinary brand managers. User invitation is separate from adding employee; no default passwords. Do not seed real staff from JZ screenshots or copy their salary amounts. Recruitment/performance extensions require separate scope and are not part of the visual baseline.

### 5.7 Sales & CRM — reference tile 07

Heading `Sales Leads`, `+ Add Lead`; clean board/list toggle, brand and owner filters. Four visible board columns New, Contacted, Proposal, Won per reference; support Qualified/Lost/Archived in validated list and applicable brand workflow without forcing extra visible columns. Card: company, brand, expected amount/currency, owner/due date where relevant. Accessible menu for stage change; drag/drop optional, never sole interaction. Lead detail includes contact, source, service interest, brand, owner, activities, next follow-up, stage, expected amount and notes. A lead may be unassigned at corporate intake; assign before brand-owned delivery/conversion. Convert won lead to client/project/sale in one idempotent transaction, with explicit conflict handling. Support brand-specific fields only when needed, e.g., carrier identifiers for dispatch; do not force dispatch fields on accounting or technology. Public contact/project/callback forms create real inquiries, route to brand by service mapping or unassigned corporate inbox, with duplicate protection and rate limits. No automatic email/SMS/call integrations unless configured and approved. Keep existing public form labels and multi-step flow unchanged.

### 5.8 Website CMS — reference tile 08 (mandatory, not a placeholder)

Heading `Website CMS`; clean 3×2 entry grid: Pages, Site Sections, Portfolio, Blogs / Insights, FAQs, Contact & Info. Each tile has line icon, title and short subtitle. Clicking opens actual list/editor. Services, Our Brands, Public Team, Media and Legal accessible inside relevant page/section areas and direct nested routes. No unrestricted drag/drop page builder. This is structured content management for the current public design, not a new design system.

#### CMS coverage map — verify against actual repository

| Public content | Admin capabilities | Preservation / publishing |
| --- | --- | --- |
| Homepage | Existing hero copy/CTA, services, brand cards, existing visual sections, approved text/images | Exact current section layout, order, art direction and motion |
| About | Existing headings, story, brand gallery, leadership/team, imagery, CTA | Existing components, image crops, GSAP and navigation |
| Services index/detail | Existing title, summary, detailed content, cards/hero/media, CTA, approved section fields, SEO, service-to-brand association | Preserve three current service routes; no obsolete offerings; links from verified destinations |
| Our brands | Canonical brand public profile, logo, gallery media, summary and external link | Use existing manifest records; no duplicate brand source |
| Insights/blog | Complete article list/editor, category, media, draft/preview/publish/unpublish, SEO | Preserve every existing article, slug, body, dates, author, cover, ordering and link |
| Portfolio/projects (where present) | Title, slug, summary, body, media/gallery, category, related brand/service, featured/order | Do not add a public portfolio route if absent; keep real existing case studies |
| Site sections | Existing typed sections, headings/body, image, alt, approved CTA, order within existing allowed groups | Immutable section templates and layout/motion in code; no arbitrary section reordering if fixed by design |
| Public team | Existing name, role, bio, photo, order, public visibility | Do not expose employee directory or payroll publicly; explicit consent/approved profile data |
| FAQs | Question, answer, grouping, order, publication | Maintain existing accordion and structured data behavior |
| Contact & footer | Existing approved company details, socials, address/map URL, footer and nav labels/links, CTA | No automatic personal data exposure; approved safe destinations only |
| Start a project/contact forms | View submissions, assignment, status, follow-up, authorized notes | Persist submissions; no fake success or public display of messages |
| Legal | Existing terms/privacy text, effective dates, status, approved details | Preserve legal publication approval/noindex behavior; no invented company address, law or approval |
| SEO / media | Existing metadata, canonical, OG, alt text, images and allowed media fields | Preserve public URLs, canonical and all approved image files |

For content families that don't exist publicly, do not invent pages, blocks, claims or dummy content. Mark absent in inventory and omit public route; operational CMS can manage existing approved draft families without publishing new design. All visible editable content must have a mapped database field or explicit code-owned exemption (layout, motion, typography, icon definitions, security). No duplicate authoring sources.

#### Existing blog / Insights editor — release-critical

- Discover actual `/insights` (and any existing blog aliases) and each current article detail route. Earlier saved Insights design describes seven initial article destinations; verify current repository count rather than assuming seven. Inventory all existing content from files/manifests/DB, including complete body, excerpts, categories/tags, authors, publication state, dates, images, alt text, SEO metadata, related article links, order and section template data. Never replace approved articles with generated substitutes.
- Admin list shows title/thumbnail, category, status, publication/update date, actions; search and filters for published/draft/archived. Add/Edit opens focused editor: title, slug, excerpt, structured body or existing compatible Markdown, cover media, alt text, author, category/tags, publish date, featured/order where existing design uses them, meta title/description, OG image and canonical override only if supported. Preserve full existing content formatting and images; handle headings, links, lists, tables and code safely; no arbitrary HTML/JS, unsanitized MDX execution or executable embeds. Keep structured blocks needed by existing renderer.
- Import existing articles **in their current approved state**. Existing live content remains published; drafts remain drafts. Keep source provenance and stable source IDs. Validate image references and links, and compare article body/metadata/route with original before switching renderer. If an item is not importable, report exact failure, keep existing rendering until fixed, never silently drop it.
- `Save draft` persists draft revision without changing live version. `Preview` renders current draft through the real public template under authorized, expiring access; no public indexing or shared-cache leak. `Publish` validates required fields and commits a consistent published revision plus an invalidation event/outbox where required. `Unpublish` removes public visibility and updates sitemap/index links after confirmation; `Archive` follows reference/retention rules. Support restore/revision history for content; concurrent edit conflict is explicit, not silent last-write overwrite. Retain slug by default; controlled slug edits need redirect/alias and collision checks; do not break indexed URLs.
- Public Insights index/detail/metadata/sitemap read the same published data from Backend. Preserve current index hero, asymmetric editorial layouts, article template, navigation/header/footer, animations, hover, image dimensions, responsive behavior, related content and current routes. No added public search or filter UI unless already approved. Admin search is separate. Dynamic changes use stable IDs, existing component adapters and scoped animation lifecycle cleanup. After publish, invalidate the appropriate route/data caches through the project's supported mechanism; verify public change without deployment. On temporary backend failure return appropriate error or approved last-known-good published snapshot with a defined recovery policy, never fake empty content or source-file fallback that can silently republish old articles.
- Acceptance: edit one existing article in test/staging, save draft, prove public unchanged, preview draft, publish, verify list/detail/metadata/sitemap and refresh after restart, then restore prior revision. Prove every initial article remains at its original URL and is editable. Test invalid data, duplicate slug, concurrent edits and unauthorized draft access.

### 5.9 Reports

Use same simple page template: date range, brand scope, report type, one chart only where useful, sortable table and authorized export. Revenue/expenses/receivables, CRM conversion, project delivery, headcount and payroll only as appropriate to caller permissions. Define numerator/denominator, time basis and currency per report. Avoid invented targets and hardcoded dashboards. Export scoped rows and redact restricted data; avoid spreadsheet formula injection; log sensitive exports.

### 5.10 Security / Settings — reference tile 09

Heading `Security`; tabs `Users`, `Roles & Permissions`, `Activity Logs`, `Login History`. User table name/email (where authorized), role, brand access, status, actions. `+ Add User` invites through actual auth provider or approved secure owner workflow, no shared/default passwords. Role editor shows permissions + scopes; cannot grant beyond actor authority; protect last corporate owner and self-lockout. Profile, corporate settings, brand defaults, verified currencies/timezone, notification preferences and security settings live in focused tabs. Reuse existing auth implementation; support password reset/change and session revocation through real provider; re-authenticate high-risk changes and support MFA if selected auth supports it. If missing, document as launch risk and enforce project security policy rather than simulating MFA. Audit logs record actor, action, target, scope, timestamp, outcome, request ID and safe changes; no secrets or unnecessary salary/PII values. Keep append-only/limited access and retention policy.

## 6. Backend architecture — required actual integration

Use standalone Node.js + strict TypeScript + PostgreSQL Backend and Next.js Frontend containing public and protected admin interfaces, consistent with saved production rules. Confirm the actual selected stack and versions in repository before implementation. Preserve an established supported standalone HTTP framework; if none, use the default in current rules (saved newer rules specify Fastify and parameterized `pg`, subject to actual stack selection). Reuse selected ORM/query layer, migration runner, auth library, package manager and storage. Do not add duplicate stack or speculative Kafka, cache, worker service or provider. Only use infrastructure mandated by applicable rules or justified by real workflows.

- Backend owns PostgreSQL access, schemas/migrations, auth/session verification, operation-level authorization, validation, business rules, transactions, media permissions, publication, idempotency, audit and public/admin APIs. Own independent dev/build/start/health commands; preserve `/health` and established `/api/auth/*` contracts.
- Frontend uses server-only `BACKEND_URL` through the existing narrow API adapter; no direct DB driver, credentials, backend implementation imports, browser-supplied roles or raw DB access. Preserve cookies, auth proxy, CSRF/origin checks, status and required headers. Server Components for suitable reads; focused Client Components for interactive tables/editors; Server Actions/Route Handlers transport only, not parallel business logic.
- Follow feature-based ownership, strict typing, camelCase/PascalCase naming as specified, DRY/KISS/SOLID where beneficial, and the 300-line maximum for maintained code files per applicable rules. Shared code contracts only if supported; no universal CRUD bypass of feature invariants. Validate runtime inputs AND untrusted responses. No production mocks, TODOs, fake success, swallowed errors, fallback database or credentials.
- Map each screen to actual API schema and use case. Use existing route naming/versioning. Logical contracts: authorized dashboard aggregate, brands/services, clients/projects/tasks, messages/files, leads/inquiries, invoices/payments/expenses, employees/attendance/leave/payroll, CMS content/revisions/publish/preview, users/roles/audit/reports. Public read APIs expose only approved published projection. Define method, schema, scope, allowed fields, limits, status/error and idempotency for each. GET never mutates. Paginated lists use bounded filters, stable sorting and tie-breaker; export separately authorized. Use appropriate 400/401/403/404/409/413/429/5xx and safe request ID/field-error contract; UI reflects actual state.

## 7. Data model — logical entities, not mandatory new duplicate tables

Inspect and extend real schema; map these logical names to actual conventions. PostgreSQL authoritative for editable content and operations, except explicitly provider-owned data. Reuse existing auth tables. Avoid JSON for relational ownership; structured content may use validated versioned JSON when appropriate. Every row has stable primary key; use existing ID types and timestamp policy.

| Domain | Logical records and relationships |
| --- | --- |
| Corporate | Corporation/settings, verified legal entities (if applicable), brands, departments, brand memberships, brand managers |
| Authorization | Existing users/sessions, roles, permissions, role grants with corporate/brand scope, audit events |
| Public CMS | Pages, typed sections, services, service-brand mapping, insights/articles, categories/tags/joins, portfolio, public team, FAQs, contact/navigation/settings, legal documents, revisions, slug aliases, media metadata |
| Clients & delivery | Clients, contacts, client-brand engagements, projects, tasks, messages, files/deliverables with explicit ownership |
| CRM | Leads, activities, follow-ups, inquiries/callbacks, sales, conversion links and stage history |
| Finance | Invoices, line items, payment records/allocations, expenses, document snapshots, numbering series |
| Workforce | Employees, brand/department assignments, attendance, leave requests, payroll runs/items, salary slips, private document metadata |
| Reliability | Existing migration ledger, import/source mapping, idempotency keys and transactional outbox/events where required |

Enforce PK/FK, not null, appropriate uniqueness, checks and indexes for actual filters/joins/authorization. Stable scoped slugs and unique invoice numbers; use composite constraints or transactional checks to reject cross-brand relationships where needed. Never globally unique email on a client table unless domain requires it. Avoid blanket cascades or soft delete; define retention/deletion per relation, restrict financial/history deletions. Versioned content and issued financial documents retain immutable snapshots. Store monetary amounts as exact decimal or integer minor units with explicit currency/rounding; never JS float totals. Store instants with timezone-aware types and named timezone when needed. Choose indexes by query evidence; parameterized SQL only, allowlist identifiers; bounded list queries; avoid N+1 and unbounded exports. Inspect query plans in safe representative environment. Large files in approved object storage or existing secure storage; database owns metadata, permissions and lifecycle, not public arbitrary file paths.

### 7.1 Authorization matrix (minimum; map to actual existing role names)

| Role | Corporate | Brand ops / CRM | Finance / payroll | CMS / Security |
| --- | --- | --- | --- | --- |
| Owner / Super admin | All authorized corporation | All brands | All where explicitly permitted | Manage publication, access and security |
| Brand manager | Own authorized summary | Assigned brands only | Limited approved financial summaries, no payroll by default | Brand-content draft if granted; no role escalation |
| Finance | Authorized scopes | Billing-relevant clients only | Finance CRUD, payroll only with separate grant | No security grants |
| HR | Authorized workforce scope | No CRM by default | Payroll only with separate grant | No public access by default |
| Sales / delivery | Assigned brands / records | Relevant leads/clients/projects/tasks | No confidential amounts beyond authorized scope | No security/CMS by default |
| Content editor/publisher | No finance/workforce access by default | None | None | Draft edit vs separate publish grant; legal approval protected |

Role is not enough: check operation, resource ID and authorized brand/record membership on every Backend read/write/export/search/upload/download; deny by default. Corporate all-brands scope requires explicit grant and still excludes unrelated sensitive resources. Public access only approved published records. Do not allow draft preview, private media or account metadata through public APIs. Verify direct endpoint calls and tampered identifiers.

## 8. Database initialization, migrations and content import — executable in repository

**This is a release requirement.** Do not stop after drawing tables. The coding agent must actually create/extend versioned migration files, import/seed workflow, environment examples, documented commands and run verification against an available authorized local/test database. Production mutation requires existing approved deployment workflow and authorization; never run destructive operations against live data.

1. Inspect DB provider/version, connection settings, SSL policy, auth schema and current migration ledger. Verify target environment without exposing secrets. Use existing selected migration runner and deployment lock; document actual invocation. If a fresh DB needs creation, provision only via approved local or provider workflow; no invented connection string. App runtime identity is least privilege; separate migration credentials when supported.
2. Create reviewed additive migrations in dependency order: corporate/brands and access references; content/media/revisions; clients/projects/CRM; finance/workforce; audit/idempotency/indexes as required. Adapt order to existing schema. Preserve applied migrations unchanged; no `DROP DATABASE`, `TRUNCATE`, reset, `db push` to production, schema auto-sync on every boot, or destructive migration. Use expand/backfill/verify/contract for live changes with bounded resumable batches and lock review. Constraints for legacy unresolved relationships may be staged safely, never bypassed in new writes. Document backup/restore and forward-repair path before production rollout.
3. Build an idempotent **existing-content import** under Backend ownership using checked-in approved site sources or an existing export, not the mockups or JZ data. Inventory all real content IDs, routes, fields and assets, detect conflicts, preserve current published/draft states and public design. Use stable source keys and persisted import ledger/checksums. Offer dry-run report: planned insert/update/skip/conflict, missing assets, duplicate slugs, unresolved relationships and old/new counts. Never overwrite an existing admin-authored revision by rerunning import. Conflict requires explicit resolution; import missing approved records only by default. Transactions per coherent record/batch, resumability, safe failure recovery. Import all present blogs including full bodies, not just metadata; verify the actual count and checksums. Do not duplicate or lose existing production content.
4. Bootstrap only actual verified company/brand/service settings plus real existing website content. No fictional dashboard, clients, users, payroll, leads, invoices, reviews, financial metrics, or placeholder branding in production. Test/dev fixtures synthetic and opt-in, never default production startup. Owner bootstrap through actual configured auth/provider or one-time secure explicit workflow; no hardcoded credentials, default passwords, or public bootstrap endpoint. If no owner exists and credentials/provider not supplied, document exact missing config and complete code/tests without fabricating login.
5. Connect public read models to imported/verified published records. Verify route parity, image references, metadata and visible layout before switching. Do not silently use stale hardcoded content after cutover. Preserve immutable code-owned assets and templates, remove redundant editable data sources only after verification. Maintain a controlled rollback plan that does not overwrite new admin edits.
6. Run actual migration and seed/import commands using verified authorized test/local environment, then run a second import to prove idempotency. Test fresh database installation and upgrade from previous schema on representative data, restart both services and prove persistence. Verify that Backend owns DB access and front-end cannot leak connection values. If DB credentials/network missing, do not claim initialization; provide actual runnable commands and exact blocker, complete unaffected work.

Suggested command responsibilities (names are illustrative; use actual package manager and scripts, add missing purposeful scripts consistent with rules): `db:migrate`, `db:status`, `content:import --dry-run`, `content:import`, `db:seed:dev` (opt-in only), `dev`, `build`, `start`, `test`. Do not copy these as working commands unless they really exist and pass. Produce README with real command lines, env key names only, execution order, target checks and expected results. Do not print secrets or ask for production secrets in chat. Keep connection credentials server-only; never `NEXT_PUBLIC_`.

## 9. Security, reliability and public publishing consistency

Use current project rules for authentication, session rotation/revocation, secure cookies, CSRF/origin validation, TLS, safe CORS, rate limits, validation, response projection, secrets, least-privilege and storage. Uploads require size/type/content validation, safe server-generated object keys, authorized finalization and private signed delivery when applicable; public image references explicitly published and ready. Sanitize rich text/Markdown and link protocols; no raw script/HTML injection, SSRF from user-supplied URLs or arbitrary embed sources. Avoid leaking personal info via search, logs, error responses or media URLs. Do not introduce a second auth system. All risky changes audited, include cross-brand tests.

Idempotency: backend deduplicates repeated create/issue/convert/payroll/payment/import/publish requests using durable operation identifiers/uniqueness + transactional business invariants, not just disabled buttons. Return prior committed result or explicit conflict for matching/reused keys as specified. Publish and cache invalidation need committed-version consistency, bounded retry/reconciliation where necessary. Use transactional outbox only where cross-system effects require it; use existing mandatory worker infrastructure if rules require. Do not fabricate payment success or mark provider delivery as sent until verified. Concurrency: protect invoice numbering, payroll periods, publication revisions, stage conversions and role changes. Audit events with actor and scope; avoid recording secrets or unnecessary PII. Monitor bounded query latency, pool use, errors, slow queries, retry and import health. Define backup/restore objectives and verify recovery before production, not just backup job success.

## 10. Implementation order and release gates

### Phase A — inventory and safety

Read rules; record actual stack and deployment commands; route/content map; verify assets and brand mapping; identify missing configs and existing working behavior; capture baseline screenshots/public routes; establish migration/rollback plan. Do not redesign public website.

### Phase B — foundation

Implement/reuse auth, corporate scope and brand grants; versioned schema migrations; initialize authorized local/test DB; build import dry-run/apply with real content; common shell, responsive tokens and accessible components. Existing published content is not switched until import is verified.

### Phase C — CMS first

Complete blogs/Insights (existing articles), services/brands, pages/sections, portfolio where present, public team, FAQs, contact, navigation/footer, media and legal gating. Connect public render/metadata/sitemap and cache invalidation; test end-to-end. Preserve all existing URLs and public motion.

### Phase D — corporate operational modules

Complete Brands, Clients, Projects, CRM, Finance, Employees, Reports, Settings, related messages/files, permissions and audit. Backend APIs first then UI integration; no fake operations. Dashboard only real derived records with explicit definitions.

### Phase E — verification and handoff

Run project-standard formatting, strict TypeScript checks, lint, import boundaries, line limits, dependency/secret checks, schema/migration checks, unit/integration/E2E and production builds for both apps. Use actual scripts and record exit status. Inspect responsive screenshots at 1440×900, 1920×1080, 1024, 768, 390; compare every nine-screen reference tile visually and ensure keyboard/contrast/reduced-motion accessibility. Validate public screenshots/behavior before/after, mobile and all existing links/animations. Use representative test DB, not production writes.

### Mandatory end-to-end acceptance matrix

| Test | Pass condition |
| --- | --- |
| Fresh init and upgrade | Migrations run once, existing data preserved, repeat import no duplicate and no admin-edit overwrite |
| Existing blog preservation | Every actual current article remains editable and reachable at its original public URL; no body/media/SEO loss |
| Draft/publish | Draft private, preview authorized, publish visible on list/detail/metadata after cache refresh, history restorable |
| Service mapping | Real service-brand relation, allowed external destination, no fabricated dispatch brand, no flight service |
| CMS complete | Every mapped current content field is editable and renders in existing public template; no dead edit buttons |
| Auth | Anonymous denied; role restrictions enforced on direct API calls; scope tampering, cross-brand reads/writes and private file access denied |
| Finance / payroll | Exact arithmetic, repeated/concurrent requests do not duplicate invoices/payroll or payments, issued records protected |
| CRM | Inquiry persists with accurate brand routing; duplicate lead conversion prevented; follow-up and stage changes persist |
| Operational CRUD | Create/edit/read/archive or valid transition for real records, after refresh and backend restart |
| Errors | Loading, true empty, denied, conflict and DB/network error remain distinct; no false success/zero |
| Public fidelity | Existing approved layouts, copy, assets, routes, canonical, animations and mobile behavior intact except explicit admin-published edits |
| Build & performance | Real commands pass, representative query plans reviewed, bounded pagination, no mock endpoints, no secrets in client bundles |

Do not mark all gates passed if external configuration prevents a real test. Report pass/fail/not run and reason. A successful frontend build alone does not constitute a completed backend or database initialization.

## 11. Final deliverables required from coding agent

- Implemented source in the real repository, reusable admin shell and complete functional pages; exact approved clean visual direction retained.
- `admin-integration-map.md` or equivalent covering existing page/component → editable fields → backend use case/API → database → public render/cache → test, plus brand mapping and any explicit code-owned exceptions.
- Reviewed migration files, content import and owner bootstrap workflow, environment examples, real initialization/setup documentation, authorization matrix and audit policies.
- Inventory/import report with actual existing article count and slugs, source vs DB counts, missing/conflicting records, and evidence of idempotency and preservation. No secret data or real private payroll in report.
- Route compatibility map, responsive screenshots for all nine approved core screens, public regression evidence and exact test/build commands/results. Report remaining blockers (e.g., actual dispatch brand, DB provider credentials, legal approval, media storage) and affected behavior honestly; do not block unrelated work.

**Final instruction:** This is an implementation contract, not a request to generate another design. Use the approved image as the admin visual baseline, protect the current public website and brand identity, and deliver working database-backed CMS and corporate operations. Existing blogs and all existing approved website content must become editable from the admin panel without source-code edits or redeployment after publication. Do not invent functionality or data to make screenshots look complete. Do not reintroduce flight booking. Follow the actual backend rules in the repository and verify real persistence.

## Appendix — reference provenance

- Approved clean nine-screen Verdec admin concept, supplied in the accompanying reference image, 8 December 2026.
- JZ admin screenshot baseline, supplied in conversation, 8 December 2026; visual/workflow reference only, not a data source.
- Saved project rule references consulted: `NODEJS_POSTGRESQL_BACKEND_PRODUCTION_RULES.md` (6 November 2026), `BACKEND_DATABASE_PRODUCTION_RULES.md` (13 October 2026), `ADMIN_CONTENT_BACKEND_IMPLEMENTATION.md`, `FRONTEND_BACKEND_POSTGRESQL_INTEGRATION_DESIGN.md`, and `VORDECH-INSIGHTS-DESIGN.md` (3 December 2026). These saved versions inform this contract; the actual repository rules and selected stack must be verified before implementation.
