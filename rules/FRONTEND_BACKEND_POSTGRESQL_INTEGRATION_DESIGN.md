# DESIGN.md — Frontend, Backend & PostgreSQL Integration

**Status:** Mandatory implementation brief. **Prepared:** 7 November 2026. **Stack:** Next.js App Router + TypeScript, Node.js + TypeScript, PostgreSQL; Fastify and parameterized pg access follow the backend rules unless the existing supported stack already has an approved alternative.

**Primary objective:** Make the existing application genuinely data-driven while preserving its approved content, routes, design, responsive behavior, and interactions. Integrate the current application; do not rebuild its public presentation from a new template.

**Governing documents:** [Frontend production rules](https://chatgpt.com/library?file_id=libfile_8df16557afa48191a1a26c8d94cc2064&account_id=personal) and [Node.js/PostgreSQL backend production rules](https://chatgpt.com/library?file_id=libfile_5af5d75049c88191be35bd135ab2e010&account_id=personal), both current version 1 when this brief was prepared. All applicable T001–T111 controls remain binding.

**Repository-specific discovery is required:** No repository or live application was supplied for this document. The implementation agent must derive the actual pages, content, schema, credentials, integrations, and design baseline from the target repository. Names and path patterns below define responsibilities; they do not assert that a particular page or feature already exists.

## 1. Non-negotiable preservation contract

- Preserve every existing approved heading, paragraph, label, CTA, link destination, navigation item, image, video, icon, logo, alt text, caption, metadata value, and locale during initial integration. Do not rewrite, shorten, translate, replace, duplicate, or invent content.
- Preserve section count/order, component hierarchy, layout, spacing, alignment, card dimensions, grids, borders, radii, shadows, colors, gradients, typography, font files/weights, image crops, responsive breakpoints, and dark/light themes where present.
- Preserve animations, scroll triggers, pinning distances, easing, durations, hover/focus behavior, sliders, marquees, sticky elements, and accessibility behavior. Converting data access is not permission to change GSAP/Lenis/Framer Motion or replace existing UI libraries.
- Keep public URLs, route groups, existing authentication URLs, query behavior, canonical URLs, anchors, and redirects intact. Do not rename or lowercase an existing published path merely to apply a convention intended for new routes.
- Initial migrated data must reproduce the current approved application. Later authorized editorial changes may update content through controlled fields and the existing templates; they do not authorize arbitrary CSS, scripts, or layout changes.
- Use SOLID where useful, DRY, KISS, purposeful feature modules, camelCase/PascalCase code conventions, and the maximum of 300 physical lines per maintained code/configuration/test/SQL file. Documentation retains the governing rules' exemption.
- No demo records, placeholder copy, fake counts, default testimonials, empty handlers, simulated API success, temporary localStorage database, hidden mock mode, or fallback to old hardcoded arrays when the real API fails.
- Missing configuration or incomplete migration must be reported as an exact blocker. Finish independent authorized work, but never disguise missing data, silently remove a section, or label an unverified integration complete.

## 2. Audit before changing code

1. Read the repository's actual AGENTS.md, frontend/backend standards, Cursor rules, package manifests, lockfiles, environment contracts, routes, migrations, and deployment configuration. Resolve current paths rather than creating duplicate rule files.
2. Inspect existing backend, authentication, admin/CMS, database, providers, queues, and object storage. Reuse supported implementations and existing data; do not create a second authentication system, duplicate database, or competing admin panel.
3. Preserve the current working state and record the source revision. Do not discard unrelated changes, reset the repository, overwrite user assets, or reformat unrelated presentation files.
4. Inventory all routes, shared components, content sources, responsive/hidden variants, locales, forms, collections, media, and SEO data. Inspect actual source data and rendered output; one homepage screenshot is insufficient.
5. Capture repeatable visual and behavioral baselines before replacing data bindings. Include each route/template, theme, menu state, representative scroll/animation state, and supported viewport class.
6. Create a field-level integration map with: route, locale, section key, component/prop, original source location, exact current value or source reference, owner, database/API field, publication state, validation, freshness, and verification method.
7. Identify each field's authority: PostgreSQL-managed editorial content, an existing external provider, authenticated user data, or immutable presentation code. Do not make two sources independently writable for the same fact.
8. Record genuine ambiguities or missing source material before dependent work. Never infer new business copy, payment behavior, provider credentials, or legal text from visual appearance.

## 3. Architecture and ownership

```mermaid
flowchart TD
    U["Public site and admin browser"] --> F["Next.js pages, actions and BFF"]
    F --> A["Node.js feature APIs"]
    A --> D[("PostgreSQL")]
    W["Durable workers"] -->|Claim committed work| D
    W -->|Authenticated invalidation| F
    A -->|Authorize media operations| M["Object storage and media CDN"]
    U -->|Scoped upload or asset delivery| M
    W -->|Process approved media| M
```

| Layer | Responsibility |
| --- | --- |
| Existing public components | Render the same approved UI from validated props; retain presentation and interaction ownership. |
| Next.js server layer | Resolve routes, read the owning API, verify its session boundary, adapt DTOs, compose pages, and manage appropriate frontend caches. |
| Node.js backend | Enforce identity/resource permissions, validation, domain rules, transactions, content publication, authoritative prices, and durable operations. |
| PostgreSQL | Persist content/revisions, domain records, constraints, operation identity, audit records, and required outbox/inbox state. |
| Workers and providers | Execute required media processing, notifications, reconciliation, and event delivery outside request lifetimes. |
| Object storage/CDN | Store controlled assets and deliver approved derivatives with explicit privacy, caching, and retention. |

- Server Components call the Node.js API through server-only feature adapters directly; they must not HTTP-fetch their own Next.js Route Handlers. Browser mutations use existing supported Server Actions or narrow same-origin BFF endpoints. [R01]
- Next.js has no PostgreSQL credentials, SQL repositories, payment transaction ownership, or Kafka consumer loops. The backend independently authorizes requests even when they came from Next.js. [R02]
- Use a modular backend with separately runnable workers. Keep managed serverless as the default; adopt Kafka, Kubernetes, distributed workflows, or additional transports only for actual required capabilities under the governing controls.
- Every accepted business operation must survive process termination. Safe warm SDK/client reuse is an optimization; correctness must not depend on process memory or local disk.

## 4. Feature files and contracts

| Existing repository area | Integration responsibility |
| --- | --- |
| Frontend/src/app | Preserve file-based routes/layouts/metadata and keep entry points thin. |
| Frontend/src/features/{featureName}/ui | Retain approved components, styles, and animation hooks. |
| Frontend/src/features/{featureName}/server | Server-only API access and DTO-to-existing-props mapping. |
| Frontend/src/features/{featureName}/actions | Required mutation entry points, delegating domain work to the backend. |
| Frontend/src/features/{featureName}/model | Pure UI models, typed outcomes, and useful boundary schemas. |
| Backend/src/features/{featureName} | HTTP contracts, application use cases, domain invariants, SQL/provider adapters, and required events. |
| Backend/src/platform and src/workers | Required configuration/pools/telemetry and worker composition; keep business logic in its feature. |
| Existing shared-contract package, if present | Safe API schema/types only; no server drivers, secrets, SDK initialization, or UI dependency graph. |

- Adapt paths to the actual repository without renaming its roots. Create a module only when real behavior needs it; no unused folder scaffold, universal repository, or pass-through service chain.
- Keep one authoritative API schema source and generated/inferred types where supported. Validate runtime requests and untrusted responses; TypeScript assertions do not prove that JSON is valid. [R03]
- Preserve public component prop contracts where practical by adding a small explicit adapter. If a prop contract must change, change only the binding and verify identical rendered structure and behavior.
- Enforce import boundaries, case-correct imports, no circular dependencies, and the 300-line ceiling in CI. Backend implementations must never enter browser bundles.

## 5. What becomes dynamic

Implement only content families discovered in the application. Every current item must appear in the integration map; no family may be silently omitted.

| Existing content family | Required dynamic behavior | Preservation requirement |
| --- | --- | --- |
| Site-wide details | Approved business name, contacts, social links, footer/legal content, and existing global notices are managed through the owning content API. | Keep initial wording, formatting, links, and placement exact. |
| Header/navigation/footer | Data supplies existing labels, destinations, grouping, and display order. | Preserve dropdown structure, interactions, active states, responsive variants, and ordering. |
| Pages and sections | Published content supplies fields for existing known section templates. | Preserve templates, section keys, order, geometry, and animations. |
| Services/subservices or equivalent | Use feature-owned records, relationships, existing slugs, and detail/list APIs. | Preserve current hierarchy, copy, media, and route structure. |
| Blog/insights, portfolio/projects, FAQs | Use real records, categories/order, publication rules, and existing layouts. | Preserve every current item and its metadata; do not generate replacements. |
| Plans/products/prices/availability | Read from the verified business authority; PostgreSQL owns only the fields assigned to it. | Preserve labels and formatting; provider-owned prices are not editable in a competing CMS. |
| Images/video/icons | Use controlled asset records and ready variants, or preserve approved immutable code-owned assets. | Keep the same subject, crop, aspect ratio, alt text, and icon meaning. |
| Contact/quote/account forms | Validate and persist through real APIs and expose truthful operation outcomes. | Retain field labels, order, layout, validation placement, and intended journey. |
| SEO and locales | Bind metadata, canonical routes, locale content, and structured data to the same published records as the page. | Preserve existing values and languages; no invented translation or locale fallback. |
| Testimonials/statistics/trust content | Manage only existing approved facts and their current presentation. | Never fabricate customers, reviews, performance claims, or totals. |

**Keep presentation in code:** CSS tokens, font binaries, breakpoints, JSX/component definitions, motion logic, and security rules stay in maintained code/configuration. A CMS is not an arbitrary HTML/CSS/JavaScript editor. Dynamic content must use the approved rendering system.

## 6. PostgreSQL content and domain model

Reuse the current schema when it provides equivalent guarantees. The following describes required data responsibilities, not a requirement to create a separate generic table for every row.

| Model responsibility | Minimum guarantees |
| --- | --- |
| Pages/routes | Stable page ID, actual site/locale scope, unchanged canonical pathname, known template key, publication pointer, and optimistic version. |
| Page revisions | Versioned content and SEO snapshot, author/time/source provenance, and immutable published history. |
| Revision sections | Stable section key, known section type, deterministic display order, typed content, and validated references bound to one revision. |
| Site configuration/navigation | Versioned shared content and ordered links with explicit locale/publication scope. |
| Domain collections | Feature-owned relational entities and constraints for the application's actual services, products, projects, posts, and other business records. |
| Media | Original object/reference, checksum, dimensions, MIME type, ownership, processing state, derivatives, and localized descriptive fields where required. |
| Submissions/operations | Real stored outcomes, ownership, status, timestamps, and durable idempotency/business identity. |
| Publication/audit/outbox | Actor/action/target/revision evidence and reliable post-commit work with stable event identity. |

- Use primary keys, NOT NULL, foreign keys, and specific UNIQUE/CHECK constraints. Protect the actual scoped route identity, revision identity, section key/order, and required operation keys at the database boundary. Required uniqueness columns must not have unintended NULL gaps. [R04]
- A published-revision pointer must reference a revision belonging to the same page and scope, enforced by suitable relational constraints and guarded writes. Never permit one page to expose another page's draft.
- Store reusable relationships, money, ownership, and searchable domain attributes relationally. JSONB is allowed for schema-validated fields of known presentation sections; it must not become an unrestricted replacement for every domain table.
- If section fields reference media or other entities, maintain validated reference integrity and usage records where deletion/publication depends on them. Do not bury critical relationships in unchecked JSON.
- Use exact money representations, deliberate currency rounding, UTC instants, and safe serialization of bigint/numeric values. Preserve the existing displayed business values on migration.
- Build a public page DTO from one committed publication snapshot. Prefer a bounded aggregate query; use a short appropriate read transaction if multiple statements must see a consistent snapshot. Avoid mixing draft sections with published metadata.
- Tenant or site isolation follows actual product scope. Do not invent a multi-tenant platform for a single-site project; do not remove tenant protection where it already exists.
- Add only measured indexes for route resolution, publication/list filtering, foreign-key access, and ordering. Review EXPLAIN evidence and query counts on realistic data; no per-section or per-card N+1 queries.

## 7. Content migration with no silent loss

1. Create a recoverable source checkpoint, database backup/restore point, and asset inventory. Keep existing original media and font files recoverable; migration is not an asset replacement exercise.
2. Export existing source/CMS content into a deterministic migration manifest using real values. Preserve text, rich-text structure, line breaks that affect presentation, order, locale, hrefs, metadata, and asset references.
3. Give each source item a stable mapping key based on its real route/locale/section/field identity, plus a canonical content hash. Do not use fragile array positions or line numbers as the only identity.
4. Produce a dry-run report: inserts, matches, conflicts, missing references, unsupported section types, invalid fields, and proposed publication records. Do not execute destructive schema synchronization, TRUNCATE, DROP CASCADE, or a database reset.
5. Apply additive migrations and import bounded coherent batches, transactionally per page/revision or other real invariant. Persist a migration ledger so an interrupted run resumes safely without one long site-wide transaction.
6. On rerun, unchanged source is a no-op. A changed source must not overwrite a later admin edit; surface a conflict or create a separate draft with provenance. Do not upsert every row over live content unconditionally.
7. Verify exact record/field counts, source hashes, references, URLs, locale coverage, section order, and asset readiness. Report all differences. Sanitization/security corrections that change approved content require explicit resolution, not silent rewriting.
8. Build a private staging release using the imported records and existing components. Run semantic-content, visual, functional, permission, and performance comparisons against the captured baseline.
9. Switch each route only after its dependency graph and parity checks pass; shared navigation/globals must support both versions during any controlled route-by-route rollout. After cutover, PostgreSQL/the declared provider is authoritative.
10. Remove obsolete duplicated content arrays from the active production path once the verified replacement is established. Retain source history and migration evidence in version control/backups. Do not ship an automatic API-failure fallback to those arrays.
11. Roll back code using a validated compatible artifact while preserving new submissions, payments, edits, and audit history. Restoring an old database snapshot merely to undo a UI deployment can erase newer work and is prohibited.

## 8. API contracts and dynamic read behavior

Reuse compatible existing endpoints. Where an endpoint is absent, implement the smallest real contract required by the discovered feature. The paths below specify a consistent new-contract convention; do not rename working public APIs or generate unused endpoints.

| Operation | Proposed contract when needed | Required behavior |
| --- | --- | --- |
| Shared public content | GET /api/v1/public/site-config | Validated locale/scope; published version; small safe DTO. |
| Existing page resolution | GET /api/v1/public/pages/resolve | Validated pathname/locale; one published snapshot and supported template. |
| Collection/detail reads | Feature-specific documented GET endpoints | Published/authorized records, explicit fields, bounded pagination/filter/sort. |
| Admin page inventory | GET /api/v1/admin/pages | Authorized scope; bounded list with draft/published version information. |
| Create/edit a draft | POST revisions; PATCH a specific page revision | Validate the known schema and expected version; prevent lost updates. |
| Publish | POST /api/v1/admin/pages/{pageId}/publish | Explicit revision, expected version, and stable idempotency key; transactional result. |
| Restore earlier content | POST /api/v1/admin/pages/{pageId}/restore | Authorized creation of a new draft from history; preserve history and current publication until explicitly changed. |
| Media upload/completion | Narrow admin upload-intent and completion endpoints | Scoped storage grant, validated object ownership, durable processing state. |
| Existing forms/transactions | Their feature-owned POST/PATCH endpoints | Real persistence, authorization/abuse policy, duplicate protection, and honest outcomes. |
| Operation status | GET /api/v1/operations/{operationId} | Authorized current state; no cross-user leakage or public caching of private receipts. |

- Publish schemas/OpenAPI for request fields, response DTOs, errors, authorization, idempotency, pagination, and compatibility. Route parameter notation is a contract pattern, not placeholder code to deploy. [R03]
- A public page response must identify its page, locale/path, template, published revision/version, SEO, and ordered typed sections. Return only fields required by the existing UI; never expose internal audit entries, credentials, draft records, or raw database objects.
- Preserve empty, missing, unauthorized, conflict, rate-limited, and unavailable outcomes distinctly. Use an actual 404 only for a missing published resource under its contract; an upstream failure must not become a fake missing page.
- Keep ordinary list defaults at 20 and maximum 100 unless the governing rules permit a measured exception. Stable cursors must include the correct ordering/filter/scope; no unbounded export disguised as a page request.
- Retain stable error codes and safe request/operation IDs. BFF adapters preserve meaningful upstream outcomes and command identity; no catch-and-return-empty or hidden retries.
- Adding a content row must not make an arbitrary executable route. Resolve only approved existing templates and permitted content paths; reserve API/admin/auth/system routes and reject conflicting slugs.

## 9. Authentication and authorization across layers

- Retain the existing supported identity system and session flow. If missing, establish one backend-authoritative integration before exposing admin/mutations; do not create two independent user/session authorities.
- For a same-origin BFF session, use the supported secure HttpOnly cookie contract. Server adapters forward only approved credentials to the configured backend; backend validation and resource permissions remain authoritative. Never trust an unsigned user/tenant header. [R02]
- Handle cookie issuance/rotation only in supported actions/route handlers. Deliberately configure domain/path/Secure/SameSite rules for the public origin; do not blindly relay arbitrary upstream Set-Cookie or all browser headers.
- Authorize draft read, edit, publish, restore, archive, media use, and administrative operations separately. An editor does not automatically receive publication, user-management, payment, or infrastructure permissions.
- Verify scope on every entity/reference. Hiding admin navigation, checking permissions only in middleware/proxy, or knowing a UUID is insufficient.
- Protect cookie mutations against CSRF, preserve Server Action origin protections, and coordinate narrow CORS/trusted-proxy rules. No secrets, database URLs, private service credentials, or refresh tokens in browser storage/public variables.
- Clear private client state on logout/account changes; reauthorize long-lived subscriptions and handle expiry without losing safe user-entered form state.
- Apply the governing shared rate/concurrency limits before expensive work. A double-click disable and a process-local counter do not replace backend controls.

## 10. Bind data into the existing frontend

1. Keep the current page and section components. Replace their content inputs through typed adapters while retaining markup, classes, CSS variables, keys, refs, and interaction boundaries.
2. Fetch initial published content in the server layer and pass minimal validated props. Reuse the same resolved publication for page content and metadata; avoid an immediate duplicate client fetch. [R01]
3. Map existing stable section/item IDs to React keys. Do not remount animated sections on every fetch by using array index, random IDs, or timestamps.
4. Preserve the exact number/order of rendered existing items after migration. Unknown section types or missing required fields are schema/publication failures; never silently filter them out or substitute filler copy.
5. Keep client components limited to genuine interaction. Do not add a global store/query library solely to read a published page or move the whole page into useEffect.
6. Reserve existing image/section geometry while data loads; loading and failure states must use the existing visual language. Do not use a full-page blank state, fake content, or unrelated skeleton design to conceal an unfinished integration.
7. Keep motion initialization tied to stable component lifecycles. Clean up scroll triggers/listeners and remeasure only when actual content dimensions require it; test pinning, sliders, and navigation after hydration/data updates.
8. Once a route is migrated, all content designated dynamic must come from its declared authority. Build-time snapshots are allowed only with an explicit freshness/rebuild contract that satisfies publication requirements; admin changes must not require manual code edits.

## 11. Admin editing and private preview

- Reuse the existing admin/CMS. If none exists, implement complete authenticated management only for actual dynamic content families discovered in section 5. Do not add a demo dashboard, arbitrary page builder, or unrelated business features.
- Connect every exposed create/edit/save/publish/archive/restore/upload action to its real backend operation. Persist changes in PostgreSQL, reflect the returned state, and prove they survive a browser reload and process restart.
- Use schema-driven field validation that accommodates the existing approved content. Do not truncate initial text to fit newly invented limits. For future edits, validate deliberate constraints and preview long text, responsive wrapping, and media crops before publication.
- Keep drafts private and published revisions stable. Require expected-version checks for editing and publication; return an explicit conflict when another editor has changed the record, preserving the current editor's input.
- Autosave is optional only when the actual editing workflow needs it. Debouncing reduces requests; it does not replace optimistic concurrency, durable save acknowledgement, or explicit publication.
- Preview must render the actual public templates with the selected authorized draft. Use the supported asynchronous Next.js Draft Mode API where applicable, but treat its cookie as a rendering switch, never as authorization. Recheck backend draft permissions; prevent public/shared caching and indexing. [R12]
- If preview links are needed, scope them to a draft/resource and authorized audience, make them short-lived, validate return destinations, and avoid leaving secret tokens in analytics or referrer URLs. Preview must not expose an unrestricted arbitrary-URL fetcher.
- Allow published references only to ready, authorized media. Show actual processing/failure states rather than treating a storage upload acknowledgement as completed optimization.
- Initial migration preserves section order and structure. Enable later reordering, optional sections, or new pages only through existing approved capabilities or an explicit product requirement; keep template and reference validation.
- Archive/unpublish/delete operations must explain real consequences, check references, and retain required history. Do not cascade-delete live media, navigation targets, submissions, or financial records from a content-editor action.

## 12. Publication transaction and state

A successful database commit and complete propagation to public caches are different outcomes. Track them separately.

1. Authenticate and authorize the actor, validate the command and idempotency scope, and identify the exact page/revision and expected version.
2. Run the publication invariant in a short transaction using one checked-out PostgreSQL client. Do not scatter transaction statements across pool.query calls. [R13]
3. Check the expected current version and required references under appropriate locks/conditional writes. Validate the entire publishable revision, allowed template/route, ready assets, and cross-record rules against a consistent state.
4. Atomically claim the scoped idempotency key and validate its canonical request fingerprint. A replay of the same command returns its prior operation/result; the same key with different parameters is a conflict.
5. Commit the immutable published snapshot/pointer, incremented version, actor audit record, durable operation receipt, and required outbox event in the same transaction. A rollback leaves none of those partially committed.
6. Release locks/connection before external network work. Do not perform cache purges, Kafka publishing, storage transformation, payment calls, or email delivery while holding this transaction open.
7. Return the committed revision and operation state. Use 202 only for an operation durably accepted but still unfinished under its contract; do not report a completed publication merely because a job was queued.
8. Trigger eligible frontend invalidation after commit and retain durable outbox delivery as the recovery path. If invalidation fails after commit, show publication committed / propagation pending and reconcile the original operation; do not create a second publication to hide that failure.
9. Make worker delivery replay-safe. Track event and publication version; an old event must never replace newer content, restore an obsolete pointer, or falsely mark an older revision as the latest public revision.
10. Restore history by creating a new draft/revision from the selected historical snapshot and following the same validation/publication path. Never mutate historical published records in place.

For changes spanning pages and shared configuration, define the actual consistency boundary. If the product requires an atomic multi-page release, use a validated immutable release manifest/version pointer; otherwise document per-resource publication. Independent commits must not be presented as an atomic release.

## 13. Cache ownership, invalidation, and freshness

- Select the caching model supported by the pinned Next.js release and actual hosting adapter. If Cache Components is enabled, follow its supported runtime/configuration model; do not mix incompatible legacy route-cache settings into that setup. [R05]
- Cache only safe published data under a key that includes every relevant site, locale, route, publication/filter version, and authorization dimension. Drafts, admin responses, private submissions, payment state, and session data must not enter public/CDN caches.
- Define freshness for each content family before release: the source of truth, cache layers, cache lifetime, maximum permitted staleness, invalidation owner, failure behavior, and verification method. Content being editable does not require every anonymous request to query PostgreSQL.
- Use narrow server-derived tags for the affected page, shared configuration, collection, or route map. A shared navigation change must invalidate dependent renderings; changing one page must not purge the entire application without a justified dependency.
- A supported Next.js Server Action may call updateTag after the backend commit to expire relevant entries for a read-your-own-writes flow. updateTag is restricted to Server Actions; it is not the worker's Route Handler API. [R06]
- A worker may call an authenticated narrow Next.js invalidation Route Handler. For immediate tag expiration use the supported revalidateTag(tag, { expire: 0 }) contract; use a named stale-while-revalidate profile only when that content's freshness contract allows stale reads. Do not use the deprecated argument-free profile form. [R07]
- Tag invalidation does not itself pre-render every page or prove global CDN freshness. Validate all configured layers and routes. Any bounded prewarming must use approved routes, concurrency limits, and real measured benefit.
- Read authoritative version/status for the editor's confirmation; refresh the relevant editor/client state. Do not infer that public propagation finished from a local optimistic state change or one browser's cached response.
- Authenticate invalidation with scoped service identity or a correctly verified signature and replay protection. Validate event identity, environment, resource scope, payload size, and allowed operations. Never accept arbitrary client-supplied purge URLs/tags.
- Preserve monotonic publication versions when filling caches. A slow earlier read or delayed event must not repopulate a current pointer with an obsolete version; test concurrent publish/read/invalidation sequences.
- Coordinate caches and tag state across replicas and the actual CDN/host. For self-hosted replicas, explicitly configure supported shared cache/invalidation behavior and deployment compatibility; local disk state is insufficient evidence of coordination. [R17]
- No undeclared stale-on-error behavior, automatic fallback dataset, or private response cached as public. If bounded stale delivery is an approved contract, it must serve a real previously published revision within that bound and expose operational degradation to operators.
- An already open public page may retain the revision it rendered until navigation/refresh unless the actual product requires live updates. Define this behavior explicitly; do not add WebSockets just to avoid explaining cache freshness.

## 14. Media pipeline without changing the design

1. Preserve original files, licensed font assets, intrinsic dimensions, current crop/focal position, alt text, and source ownership. Do not substitute stock imagery, generate replacement artwork, change fonts, or alter logos during integration.
2. Authorize an upload intent in the backend and issue a short-lived grant restricted to the intended object, size/type policy, owner, and operation. Upload directly to controlled storage when appropriate; do not route large file bodies through ordinary JSON endpoints.
3. On completion, verify actual stored object ownership, checksum, size, decoded media type/signature, dimensions, and processing limits. Do not trust file extensions or browser MIME values. Apply safe handling for SVG, malware scanning where required, and protection against decompression/resource exhaustion. [R08]
4. Persist processing state and enqueue real work durably. Use Sharp or the approved image service for suitable images; use trusted SVG optimization and an approved video processor only where those asset types actually exist. Bound decoding, transformations, concurrency, time, and output sizes. [R09]
5. Keep explicit uploaded/processing/ready/failed states and actionable errors. Mark ready only after required derivatives exist and pass validation; publication must not reference an unfinished or quarantined asset.
6. Use immutable content-versioned object names for derivatives and cache them at the CDN. Preserve originals and references needed by retained revisions; garbage-collect only proven unreferenced objects after the required retention window.
7. Feed existing image slots through next/image or the approved compatible loader with accurate sizes, width/height or reserved aspect ratio, and supported responsive formats. Configure narrow remotePatterns for actual asset origins/paths; do not make the optimizer an arbitrary remote fetch proxy. [R10]
8. Keep the existing crop and visual quality at delivered dimensions. Inherit the 120 KiB mobile LCP, 200 KiB desktop LCP, and 40 KiB thumbnail budgets. Use WebP by default and compare AVIF size/quality/cold-processing cost; no claim that every source can be compressed to an arbitrary tiny size without tradeoffs.
9. Do not lazy-load the actual LCP image. Choose one supported priority/preload strategy appropriate to the pinned Next.js version and actual responsive layout; avoid eagerly loading every image or both hidden desktop/mobile copies. Lazy-load appropriate below-fold assets. [R10]
10. Avoid chained on-demand recompression across storage, image service, Next.js, and CDN. Pick the transformation owner, test cold and warm delivery, and preserve browser/CDN caching.
11. Preserve video poster, controls, reduced-motion behavior, and existing interactions. Keep noncritical video downloads off the initial rendering path; do not replace a required accessible text section with video.

Optimization is accepted only when the measured transfer/rendering improves and approved visual output remains intact.

## 15. Forms, duplicate submissions, and payments

- Every existing public or authenticated form must reach a real feature endpoint with authoritative validation. Persist accepted data before displaying success; an email notification alone is not durable submission storage.
- Keep the original field order, labels, required/optional meaning, validation placement, focus behavior, consent semantics, and confirmation journey. Use accessible pending/error states without redesigning the form.
- Disable duplicate interaction while pending as a usability measure. Create one stable command identity per user intent and preserve it across retry, BFF forwarding, slow responses, and operation-status reconciliation.
- Scope idempotency records to the correct actor/session, feature/action, and business context; fingerprint meaningful validated input. Concurrent identical requests must converge on one durable effect, and mismatched reuse must fail clearly.
- Bound keys and retention according to the longest supported retry/recovery period. Never expose a response solely because another user knows an idempotency key; authorize replay/status access again.
- A page reload or multiple tabs can generate different transport keys. Protect the actual business invariant with appropriate uniqueness, reservations, or guarded transitions as well. For free-text contact forms, define a deliberate duplicate policy; do not reject all future messages merely because an email address matches.
- A timeout/disconnect is an unknown write outcome until reconciled. Show a pending/unknown state and query the authorized operation or replay the same safe command; do not silently generate a new key, switch provider, or ask the user to pay again.
- Persist required notifications in the same transaction's outbox and send them through replay-safe workers. Distinguish submission accepted from notification delivered.
- Do not log raw form secrets, unnecessary personal data, card fields, authentication tokens, or full sensitive payloads. Apply actual retention and access requirements to submissions.

**Where payments already exist or are explicitly required:**

- Backend code determines amount/currency/order ownership from trusted records and validates inventory/reservations. Browser totals and hidden inputs are untrusted.
- Persist the business operation and its provider command identity before the external call. Use the provider's supported tokenization/checkout and idempotency semantics; do not collect/store raw payment credentials in this integration.
- Keep stable provider keys for retries of the same payment/capture/refund intent. Provider key retention is not a permanent business uniqueness guarantee; pin and verify the actual API version's behavior. Stripe's v1 and v2 idempotency behavior differs. [R15]
- Verify webhook signatures using the provider-required raw payload and configured secret. Persist verified delivery identity before acknowledgement and deduplicate processing; handle duplicate and out-of-order events. [R16]
- Advance order/payment/ledger state only through guarded authoritative transitions. A success URL, client callback, screenshot, or optimistic UI cannot mark payment settled.
- Reconcile ambiguous requests against the provider and durable operation state. Capture/refund/reversal are separate authorized business operations with their own identity and audit trail.
- Do not introduce payment routes, provider dependencies, or financial tables into an application that has no payment requirement.

## 16. Durable events, Kafka, jobs, and real-time updates

- Required publication invalidation, notifications, and media work begin from committed outbox records or an equivalent verified atomic handoff. Never use unawaited promises, in-process timers, or a serverless post-response callback as the only durable delivery mechanism.
- Use the application's existing approved queue/event infrastructure. If Kafka is required, keep its producers/consumers behind backend/worker boundaries; browsers and Next.js page renders never hold broker credentials or consumer loops.
- Event contracts include stable event ID, type/schema version, resource/aggregate ID, scope, committed aggregate version, timestamp, correlation/causation identity, and only necessary safe fields. A timestamp alone is not a global ordering mechanism.
- Partition events by the actual ordering key when ordered processing is required. Design idempotent consumers and transactional inbox/deduplication with their PostgreSQL changes, then checkpoint only work whose effects are safe. Kafka transactions do not automatically include PostgreSQL writes or payment providers. [R14]
- The outbox relay may publish twice after a crash between broker acknowledgement and its own database acknowledgement. That is an expected recovery case; durable consumer identity and business invariants must prevent duplicate effects.
- Bound producer buffers, consumer batches, per-key concurrency, retries, and backlog age. Use the governing client/version-specific acknowledgement, idempotent producer, consumer isolation, and checkpoint settings; do not copy Java settings blindly into a different Node client.
- Persist retry scheduling with bounded exponential backoff/jitter and a finite budget. Put exhausted work into a controlled dead-letter/review flow with an owner, reason, original identity, safe replay procedure, and alert; never discard accepted work silently.
- Use sagas/compensating operations only for actual cross-system workflows. Record progress and recovery decisions; do not wrap PostgreSQL, Kafka, storage, and payments in an invented universal transaction.
- Scheduled reconciliation and cleanup jobs need stable run identity, overlap protection, bounded batches, and crash recovery. Use leases/fencing only when genuinely required; an expired lock must not authorize a stale worker to overwrite newer state.
- Choose SSE for required one-way updates, WebSockets for required bidirectional interactions, or bounded polling when appropriate to the product/host. Select one justified contract per feature; do not install all transports or add automatic fallback chains.
- Real-time updates carry safe resource/version information, enforce subscription authorization, bound buffers, and support deliberate resynchronization. They never become the source of truth or bypass authoritative operation-status reads.
- Where Kafka or live transports are absent and unnecessary, record that applicability decision. Keep all content migration, durability, and duplicate-safety guarantees without installing unused infrastructure.

## 17. Routing, SEO, and localization

- Preserve Next.js file-based routing and the existing route/layout structure. Use dynamic segments only for actual existing content patterns; support direct navigation, refresh, nested routes, and legitimate query state.
- Resolve a route against the approved published page/feature record and known template. Reserve system routes and validate slug/path normalization without rewriting existing public URLs.
- Preserve canonical paths, metadata, social images, robots behavior, structured data, breadcrumb hierarchy, and existing redirects. Generate visible content and metadata from the same resolved published revision.
- Include only appropriate published public URLs in sitemaps. Draft/preview/admin routes must remain access-controlled and non-indexable; noindex is not a security boundary.
- Keep existing language and locale-specific assets/copy intact. Publish explicitly selected locale revisions; do not invent translations or silently show a different language when localized content is missing.
- Preserve existing anchors, deep links, campaign query behavior, pagination/filter navigation, and back/forward behavior. Validate permitted query filters/sorts server-side and keep query size/work bounded.
- Distinguish missing content, unauthorized access, temporary backend failure, and invalid navigation under their actual contracts. Do not return a successful blank page or convert an API outage into a permanent SEO 404.

## 18. Performance, query shape, and slow networks

These are inherited project budgets, not official framework guarantees. The deployment must measure them with realistic content and traffic; this document cannot guarantee zero latency or perfect behavior on every network.

| Boundary | Required initial gate |
| --- | --- |
| Frontend server read | p95 ≤ 500 ms warm and ≤ 1,500 ms cold, including upstream work but excluding browser-to-host network time. |
| Ordinary backend API | p95 ≤ 300 ms read / 500 ms write; p99 ≤ 1,000 ms; explicit durable workflows have separate contracts. |
| Critical OLTP query | p95 ≤ 50 ms and p99 ≤ 200 ms on production-shaped data; investigate recurring queries over 100 ms. |
| Request deadlines | Frontend ceilings 5 s read / 10 s write; backend 3 s read / 8 s ordinary write, always within the shorter remaining end-to-end budget. |
| Foreground database work | Acquisition wait ≤ 250 ms, lock timeout 250 ms, statement timeout 1,000 ms, transaction deadline 2,000 ms; remaining request time takes precedence. |
| Initial route delivery | Compressed JavaScript ≤ 150 KiB, CSS ≤ 40 KiB, fonts ≤ 80 KiB, HTML + RSC ≤ 100 KiB, and total initial transfer ≤ 500 KiB under the frontend measurement contract. |
| Field experience | p75 LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, measured separately for mobile and desktop. |
| Slow-network laboratory | 400 Kbps down/up, 400 ms RTT, 4× CPU slowdown; meaningful main content ≤ 3 s and LCP ≤ 5 s. |
| Lists and payloads | Ordinary list default 20/max 100; ordinary JSON request body 256 KiB default; complete serialized event 100 KiB default. |

- Serve useful server-rendered content without a client JavaScript fetch waterfall. Bound the initial render payload; do not transfer the entire CMS or every collection to render one page.
- Resolve a page and its required references with a bounded query plan; do not query once per section, navigation item, image, card, or permission row. Track query count and cumulative time, not only individual query duration.
- Review representative EXPLAIN plans, data skew, selective filters, ordering, keyset pagination, and index maintenance cost. Do not declare every sequential scan wrong or add an index to every column.
- Size the database/proxy pool against peak instances and all worker/admin/migration connections, with reserved headroom. Autoscaling must respect the database connection/concurrency budget.
- Use short transactions and ordered locking/guarded updates. No network calls inside SQL transactions, no unbounded Promise.all fan-out, no CPU-heavy media work on request event loops, and no unbounded in-memory caches.
- Read replicas are optional and must satisfy freshness. Editor confirmation, payment reconciliation, and publication-pointer checks requiring read-your-own-writes must not silently read a lagging replica.
- Test cold starts, empty caches, large real pages, slow storage, API degradation, and peak/burst/soak traffic. Report error rates, completed throughput, queue age, event-loop delay, memory, tail latency, and cost together.
- Keep transfer optimizations compatible with the original design: preserve fonts/crops/animations, remove duplicate downloads and unnecessary client code, and measure actual gains. If existing approved content exceeds a budget, report the concrete conflict; do not silently delete content or raise the budget.

## 19. Configuration, serverless deployment, and rollout

Use the actual project's naming and secret manager. This table defines ownership; it is not a request to ship dummy environment values.

| Configuration responsibility | Owner and constraint |
| --- | --- |
| Backend origin/API contract version | Next.js server-only configuration; fixed allowlisted destination, never a browser-controlled proxy target. |
| Session/auth verification and rotation | Owning identity/backend integration, with only required credentials at the BFF; no parallel session authority. |
| PostgreSQL connection/pool/proxy limits | Backend and workers only; application role has least privilege. |
| Migration credentials | Controlled release job only; separate from the runtime application role. |
| Object storage/media delivery | Backend grants and workers own privileged access; browser sees only appropriate asset URLs/scoped grants. |
| Invalidation identity/endpoint | Environment-scoped worker and Next.js server configuration, with verified replay protection. |
| Queue/Kafka/provider credentials | Only owning backend/worker components, and only if those integrations are actually used. |
| Telemetry/release identity | Safe identifiers across Next.js, Node.js, workers, and database spans; redact sensitive fields. |

- Validate required configuration at the appropriate startup/build/deployment boundary. Missing secrets or origins must fail clearly; never substitute localhost, sample keys, fabricated URLs, or a mock service in production.
- Pin supported runtime/framework/driver versions and preserve the lockfile. Do not upgrade styling/animation libraries or replace the frontend framework merely to perform integration.
- Deploy frontend and Node.js APIs to verified compatible managed serverless runtimes near the primary data region. Confirm body limits, duration, concurrency, image processing, cache features, streaming, networking, and cancellation for the selected host.
- Run durable workers on a managed job/event runtime or supported worker service suited to their lifetime. A long-running Kafka consumer is not an ordinary short-lived request function.
- Apply migrations through one controlled release job with mutual exclusion and compatibility checks. Rehearse expand/migrate/contract changes, backfills, index creation, and recovery on production-shaped data before release.
- Use immutable build artifacts, separate environments, least-privilege secrets, dependency/secret scanning, and real health/readiness checks. Do not run migrations on every function cold start or health probe.
- Keep old/new frontend and API/schema versions compatible during rolling/canary/blue-green transitions. A feature flag can control verified routing/cutover; it cannot mask a nonfunctional implementation.
- Validate the rollback artifact against the current additive schema and preserve writes made after rollout. Delay destructive cleanup until compatibility and retention windows have passed.
- Use infrastructure as code for actual resources. Docker/Kubernetes/Helm/Terraform requirements follow deployment applicability in the governing controls; a managed serverless deployment does not require a duplicate idle cluster.
- Define backup/PITR retention, restore-tested recovery objectives, object-storage protection, failure escalation, and publication/payment/submission reconciliation. Do not call a backup successful without a demonstrated restoration path.

## 20. Required integration and preservation evidence

Run checks against real implementations and a production build. Use controlled test data only inside isolated tests; no fixture/demo content may enter the actual migrated application.

| Verification | Passing evidence |
| --- | --- |
| Content inventory | Every original route/locale/section/field/item/link/media reference accounted for; initial values and order match the migration manifest; unexplained missing/changed items = 0. |
| Visual parity | Before/after screenshots and reviewed diffs across actual templates, themes, menus, and representative states; no unapproved typography, spacing, crop, color, geometry, or layout change. |
| Responsive behavior | Check supported sizes, including 320, 390, 768, 1024, 1440, and 1920 CSS-pixel widths where applicable; include existing ultra-wide layouts and representative heights/orientations. |
| Interaction/accessibility | Keyboard/focus/labels, mobile menus, links, sliders, scroll pinning, hover states, reduced motion, form errors, and history navigation retain intended behavior. |
| Durable admin edits | Real API/DB save survives refresh and process restart; private draft remains invisible publicly; unauthorized read/edit/publish fails. |
| Concurrent editors | Two editors on the same version cannot silently overwrite each other; conflicts preserve input and reveal the current authoritative version. |
| Publication consistency | Page content/SEO/references come from the intended committed publication; stale events cannot revert it; related atomic-release requirements are actually met. |
| Cache propagation | Warm caches, multiple app instances, CDN, locale variants, and editor refresh obey the documented freshness contract; drafts/private state never leak. |
| Import restart/rerun | Interrupted import resumes; identical rerun is a no-op; later editorial changes are not overwritten; missing references and hash differences fail visibly. |
| Malformed content | Unknown template/section, invalid required field, bad relation, and unready asset block publication; renderer does not silently omit content. |
| Duplicate commands | At least 100 concurrent attempts with the same command across multiple instances create one effect; parameter mismatch conflicts; retries after a lost response recover the original operation. |
| Distinct-key business duplicates | Separate tabs/keys cannot violate actual one-payment/one-reservation/one-order invariants; legitimate separate form submissions remain possible. |
| Provider recovery, if used | Timeout after external acceptance, webhook duplication/reordering, worker crash, capture/refund retry, and reconciliation produce the correct durable business state. |
| Event recovery, if used | Crash before/after acknowledgement, consumer replay, poison event, broker outage, and safe dead-letter replay preserve effects and ordering requirements. |
| API/database outage | No fake success, hardcoded fallback, empty-array masking, accidental 404, or duplicate retry; unknown writes remain reconcilable. |
| Media safety/performance | Oversized/corrupt/forbidden uploads rejected; ready-state verified; reference retention works; correct responsive dimensions/crops and transfer budgets hold. |
| Security boundaries | Object/tenant permissions, CSRF/CORS, SQL parameterization, stored rich-text XSS, SSRF, secret exposure, rate limits, and upload authorization tested where applicable. |
| Production performance | Cold/warm rendering, slow-network lab, realistic database/load/burst/soak, query counts/plans, and configured budgets measured with reproducible results. |
| Rollback and restoration | Previous compatible artifact works with current data; new edits/submissions/payments remain intact; backup restore/reconciliation drill documented. |
| CI quality | Frozen install, format/lint/types, 300-line/import boundaries, meaningful tests, contract compatibility, migration rehearsal, production build, and applicable scans/budgets fail on actual errors. |

For visual checks, use Playwright or the existing equivalent with consistent browser, OS, fonts, viewport, data, and timing. Stabilize comparisons without deleting the animation behavior under test; separately test motion. Review diffs before accepting new baselines, and never automatically approve snapshots to make CI pass. [R11]

## 21. Traceability to all 111 governing controls

The two production-rule files contain the individual normative rules. This integration brief adds the cross-layer obligations below; it does not replace or weaken any control.

| Control IDs | Integration evidence required |
| --- | --- |
| T001–T013: Backend, APIs & infrastructure | Shared identity/rate policies; cache ownership; proxy/gateway forwarding; actual deployment topology; CI/CD; compatible container/orchestrator use where needed; explicit timeout/circuit/retry/backoff ownership. |
| T014–T024: Messaging & distributed systems | Durable command identity; transactional outbox/inbox; required queues/pub-sub/events; honest saga/compensation boundaries; controlled retries/DLQ/cron; justified authenticated real-time transport. |
| T025–T044: Database, concurrency & memory | Constraints, query plans/counts, pools, replica freshness, justified partition/shard choices, consistency during failures, optimistic/pessimistic concurrency, fencing where needed, race/deadlock recovery, bounded memory/GC/work queues. |
| T045–T050: Scaling & caching | Instance/worker capacity limited by dependencies; measured horizontal/vertical scaling; correct CDN/edge cache keys, privacy, asset delivery, and invalidation. |
| T051–T057: Release engineering | Owned flags, compatible canary/blue-green/rolling strategy, tested rollback, and actual health/readiness/liveness behavior for selected infrastructure. |
| T058–T066: Observability | Correlated browser/server/worker operations; safe logs/traces/metrics; content-publication lag and duplicate-effect signals; SLIs/SLOs/error budgets and actionable alerts with owners. |
| T067–T080: Security & authentication | Environment secrets/IAM, existing OAuth/session/JWT rotation, TLS/encryption, edge/WAF/DDoS controls where provided, narrow CORS, CSRF, SQL/XSS/SSRF and object-level authorization checks. |
| T081–T090: Database maintenance & reliability | Additive schema/version compatibility, repeatable imports, tested backups/DR/failover, justified regional behavior, controlled failure drills, cost/cold-start/host-limit evidence. |
| T091–T103: Networking & protocols | End-to-end latency/throughput/p99 measurement; partition/skew handling; DNS/connection/HTTP behavior; gRPC only when justified; signed/deduplicated webhooks and compatible API/schema releases. |
| T104–T111: DevOps & operations | Actual IaC/Terraform/Helm applicability, safe build caches/dependency management, owned operational runbooks, incident response/on-call, and evidence-based postmortems. |

Maintain one implementation record keyed by each T001–T111 ID with its owning layer, applicability decision, concrete implementation reference, validation evidence, and operational owner. A justified “not applicable” for an unused technology does not waive the underlying applicable reliability requirement.

## 22. Implementation sequence

1. **Establish the preservation baseline:** inspect the real repository, build/run the current application, record content/routes/assets/behavior, and identify existing services. Do not begin by rebuilding the UI.
2. **Define the actual integration map:** decide field authority, API/DTO contracts, schema changes, permissions, publication/freshness boundaries, and runtime limits for discovered features.
3. **Build compatible persistence and migration:** implement necessary additive migrations, import real content with provenance, and verify a private staging dataset with no omissions.
4. **Complete one real vertical read:** connect one existing representative page through its preserved component → Next.js server adapter → Node.js API → PostgreSQL record. Verify exact content, rendering, SEO, and error behavior.
5. **Complete the corresponding real write:** connect its actual admin edit/preview/publish path, optimistic conflict handling, idempotency, audit/outbox, and cache propagation. Prove durability.
6. **Extend across the inventory:** integrate every designated content family, public route, form, and required provider while preserving templates, assets, interactions, and route contracts. Do not stop after the first page.
7. **Verify recovery and budgets:** run the section 20 matrix, fix defects, and collect concrete evidence. No disabled checks, fake service responses, or hidden fallback arrays to manufacture success.
8. **Cut over with a recovery path:** deploy compatible artifacts/migrations, verify production observations within the release policy, and remove obsolete active duplicate sources only after parity and recovery checks.
9. **Hand over the actual result:** provide implemented file/feature references, remaining operational setup, migration and verification results, and the run/restore/reconciliation instructions required by the real deployment.

Every exposed capability must be complete and connected. An unavailable real provider or credential is a named blocker for that capability, not permission to substitute demo behavior.

## 23. Definition of done and implementation handoff

The integration is complete only when the actual repository demonstrates all applicable items:

- [ ] All original approved content, routes, media, metadata, locales, design tokens, responsive layouts, and interactions are preserved with reviewed evidence.
- [ ] Every field designated dynamic is mapped to a declared real authority and the existing UI; no forgotten static duplicate remains writable.
- [ ] The actual admin workflow can safely change intended fields and publish through validated revisions without editing source code.
- [ ] Frontend/API/database contracts are validated and compatible; authorization is enforced in the backend for every protected resource.
- [ ] Migration is repeatable, restartable, auditable, and proven not to overwrite later edits or lose references/content.
- [ ] Concurrent edits, double clicks, repeated submissions, ambiguous outcomes, payment retries where applicable, and event redelivery cannot violate business invariants.
- [ ] Cache propagation, media processing, notifications, and required provider jobs have durable state and tested recovery.
- [ ] Required production-build, visual, functional, security, database, performance, and rollback checks pass with actual results recorded.
- [ ] Maintained code/configuration/test/SQL files meet the 300-line maximum and feature boundaries; no unused scaffolding, placeholder handler, dead code, or silent fallback is shipped.
- [ ] Each T001–T111 control has an applicability/owner/evidence entry; selected hosting limitations, operational ownership, and recovery procedures are recorded.
- [ ] The final handoff identifies exactly what changed, what was tested, what remains blocked, and how to operate the implemented system.

Required implementation artifacts are the completed integration map, content/asset baseline, migration report/ledger reference, API/schema contracts, visual/content comparison results, relevant integration/performance evidence, applicability record, and deployment/recovery runbook. These must contain actual project findings, not empty template tables.

**This document is the integration design and acceptance contract. It does not certify an unseen application's content, security, performance, or implementation as already verified.**

## 24. Official reference basis

Official documentation governs API behavior; the architectural boundaries, 300-line limit, preservation contract, and numerical budgets are project policy. References were checked on 7 November 2026. During implementation, match the repository's pinned supported versions and hosting adapter rather than blindly copying the newest configuration.

| Reference | Official documentation |
| --- | --- |
| R01 | [Next.js backend-for-frontend guidance][R01] |
| R02 | [Next.js data security][R02] |
| R03 | [Fastify validation and serialization][R03] |
| R04 | [PostgreSQL constraints][R04] |
| R05 | [Next.js Cache Components configuration][R05] |
| R06 | [Next.js updateTag][R06] |
| R07 | [Next.js revalidateTag][R07] |
| R08 | [OWASP file upload guidance][R08] |
| R09 | [Sharp output formats and transformations][R09] |
| R10 | [Next.js Image component][R10] |
| R11 | [Playwright visual comparisons][R11] |
| R12 | [Next.js Draft Mode][R12] |
| R13 | [node-postgres transactions][R13] |
| R14 | [Apache Kafka design and delivery semantics][R14] |
| R15 | [Stripe idempotent requests, if Stripe is the selected provider][R15] |
| R16 | [Stripe webhook verification and delivery, if applicable][R16] |
| R17 | [Next.js self-hosting, cache coordination, and deployment behavior][R17] |

[R01]: https://nextjs.org/docs/app/guides/backend-for-frontend
[R02]: https://nextjs.org/docs/app/guides/data-security
[R03]: https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/
[R04]: https://www.postgresql.org/docs/current/ddl-constraints.html
[R05]: https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents
[R06]: https://nextjs.org/docs/app/api-reference/functions/updateTag
[R07]: https://nextjs.org/docs/app/api-reference/functions/revalidateTag
[R08]: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
[R09]: https://sharp.pixelplumbing.com/api-output/
[R10]: https://nextjs.org/docs/app/api-reference/components/image
[R11]: https://playwright.dev/docs/test-snapshots
[R12]: https://nextjs.org/docs/app/api-reference/functions/draft-mode
[R13]: https://node-postgres.com/features/transactions
[R14]: https://kafka.apache.org/44/design/design/
[R15]: https://docs.stripe.com/api/idempotent_requests
[R16]: https://docs.stripe.com/webhooks
[R17]: https://nextjs.org/docs/app/guides/self-hosting

