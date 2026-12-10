# Next.js Frontend Production Rules

**Status:** Mandatory implementation and release policy. **Reviewed:** 6 November 2026. **Scope:** Next.js frontend, its server-rendering layer, and any necessary backend-for-frontend endpoints deployed on serverless infrastructure.

**Companion:** [Node.js and PostgreSQL backend rules](https://chatgpt.com/library?file_id=libfile_5af5d75049c88191be35bd135ab2e010&account_id=personal). **Expansion:** All 111 enterprise topics are mapped in section 20; additional release evidence is in section 21.

## 1. Authority and non-negotiable outcomes

- Build complete, purposeful production functionality. Every component, function, dependency, configuration entry, and abstraction must serve an accepted requirement, necessary security control, or verifiable operational need.
- Never ship demos, prototypes, temporary implementations, fake API responses, fabricated business content, sample credentials, no-op handlers, unfinished buttons, disabled real integrations, commented-out implementations, or TODO-based functionality. If a required contract, credential, or approved asset is missing, report the exact dependency and finish independent work; do not simulate completion.
- Follow the official documentation for the exact installed Next.js and React versions. Record and pin the chosen supported release and host adapter. Recheck compatibility when initializing or upgrading; documentation snapshots are not an instruction to install a historical version. [S01], [S02]
- The **300-line ceiling, feature architecture, naming scheme, dependency restrictions, and numerical performance budgets below are project policies**. They are not claimed to be universal Next.js requirements. Official APIs govern framework behavior; this document governs how the project uses them.
- No unnecessary fallback paths: no alternate API hosts, silent defaults for required data, hidden retries, automatic mock mode, or catch-and-ignore logic. Genuine empty results, validation messages, loading states, and recoverable errors are required product behavior, not temporary code.
- Tests may use isolated fixtures and controlled dependency doubles. They must never enter production bundles, deployed routes, public assets, or production environment branches.
- Do not label work production-ready until the applicable release gates pass. This document specifies requirements; it does not certify an application that has not been built and measured.

## 2. Baseline technology and configuration

- Use **Next.js App Router, React, strict TypeScript, and a supported Node.js LTS runtime** compatible with the chosen host and pinned framework release. Use one package manager: pnpm by default; pin its version and commit one lockfile. CI installs must use the frozen lockfile.
- Use the current documented Cache Components model: enable `cacheComponents: true` and `partialPrefetching: true` on a compatible release. Use Node.js serverless functions. With Cache Components, omit route-level `runtime` exports; do not select Edge or copy incompatible legacy segment configuration. [S04], [S06]
- Use the framework's supported default production bundler. Do not add custom Webpack configuration, Babel configuration, a custom server, or experimental runtime features without a concrete requirement and a documented compatibility review.
- Enable TypeScript `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes`. Keep the generated Next.js TypeScript integration. Use Next.js ESLint configurations, React Hooks rules, typed lint rules, and one formatter. Never disable build type checking. [S21], [S22]
- Use CSS Modules plus shared CSS custom properties by default. If the project deliberately adopts Tailwind, record that decision and use it consistently; do not introduce competing styling systems or a runtime CSS-in-JS dependency casually.
- Prefer native Web APIs and framework features. Add a library only when its required capability, maintenance status, license, serverless compatibility, and client bundle cost are understood. Do not install multiple libraries for the same responsibility.
- Record actual versions, hosting capabilities, API ownership, environment variables, cache policy, expected traffic, and performance budgets in project documentation before the corresponding feature is released. Keep these records current.

## 3. Feature-based architecture and dependency boundaries

The following are ownership patterns, not a scaffold to generate wholesale. Create a directory only when real code needs it. `{featureName}` means an actual product capability, named in camelCase. Next.js routing stays in `src/app`. [S01]

| Location | Responsibility and boundary |
| --- | --- |
| `src/app/` | File-based routes, layouts, metadata, route boundaries, and thin HTTP entry points; compose features here. |
| `src/features/{featureName}/ui/` | Feature-specific React components and colocated styles. |
| `src/features/{featureName}/model/` | Feature types, pure transformations, and necessary validation schemas. |
| `src/features/{featureName}/server/` | Server-only API adapters and use cases; authenticate and authorize protected operations. |
| `src/features/{featureName}/actions/` | Only required Server Action entry points; delegate to the feature's server functions. |
| `src/features/{featureName}/hooks/` | Reusable feature interaction logic that genuinely requires React hooks. |
| `src/shared/ui/` | Domain-independent primitives with a real shared purpose. |
| `src/shared/lib/` | Small domain-independent pure utilities; no miscellaneous dumping ground. |
| `src/shared/server/` | Server-only transport, session integration, configuration, rate-limit adapter, and observability when needed. |
| `src/shared/config/` | Explicit public configuration and design tokens; no secrets or server imports. |
| `public/`, `tests/e2e/`, `scripts/` | Approved public assets, cross-feature journeys, and purposeful automation respectively. |

- Dependency direction is `app` to `features` to `shared`; `shared` must not import features or app routes. Features must not import app files. Cross-feature composition belongs in app-level composition, not circular feature imports.
- Within a feature, keep pure model code independent of React, Next.js request APIs, and infrastructure. Server adapters may use model code; browser UI must never import ordinary server modules. A framework-supported import of an explicitly exported Server Action is the narrow exception.
- Expose only deliberate feature entry points. Do not deep-import another feature's internals or create a single barrel that re-exports client UI, secrets, and server adapters together. Prefer direct imports; split public client and server entry points only if needed.
- Enforce boundaries, forbidden imports, and dependency cycles in CI. Use `@/` for imports rooted at `src`; use short relative imports inside the same local module. Avoid deeply traversing parent paths.
- Keep persistence, migrations, authoritative business rules, and durable jobs in the owning backend/service. The frontend's server layer adapts APIs and secures UI operations; it must not become a duplicate business backend. [S03]

## 4. SOLID, DRY, KISS, and design patterns

| Principle or pattern | Required application |
| --- | --- |
| Single responsibility | Give a module one reason to change; separate rendering, network access, validation, and business calculations when they are distinct responsibilities. |
| Open/closed | Add real variants through composition or a small strategy interface; avoid editing a giant conditional for every new case. |
| Liskov substitution | Interchangeable implementations must preserve inputs, outputs, errors, and guarantees; do not hide incompatible behavior behind one type. |
| Interface segregation | Expose the smallest useful props and contracts; do not pass a whole user/session/API client when a few safe values suffice. |
| Dependency inversion | Depend on small capability contracts at actual I/O seams; inject a dependency only where replacement or testing requires it. |
| DRY | Share stable knowledge and repeated rules; do not force unrelated features into an abstraction merely because their markup looks similar. |
| KISS and YAGNI | Prefer direct functions and composition. No speculative services, generic repositories, base classes, event buses, dependency-injection containers, or future-proof extension layers. |
| Adapter and use-case functions | Translate external API contracts at the boundary; keep feature orchestration separate from transport and rendering when orchestration exists. |
| Composition and custom hooks | Compose UI with explicit props/children; extract a hook only for meaningful reusable React behavior, not to rename one built-in call. |

- Add Strategy, Factory, Repository, Observer, or state-machine patterns only when the actual problem needs their behavior. A pattern name is not a reason to create code. Prefer a discriminated union for a small finite state model.
- Every wrapper must add an identifiable guarantee or reusable policy. Delete pass-through layers that provide no useful boundary. Avoid blanket `useMemo`, `useCallback`, and memoization without evidence of a cost or identity requirement.

## 5. Naming conventions

| Item | Convention |
| --- | --- |
| Variables, parameters, functions, object properties, ordinary constants | camelCase; meaningful verbs for operations and nouns for values. |
| Components, component files, types, interfaces, necessary classes | PascalCase: `AccountMenu.tsx`, `AccountProfile`; no `I` prefix for interfaces. |
| Hooks and hook files | `use` plus PascalCase concept: `useAccountMenu.ts`; follow the Rules of Hooks. |
| Non-component TypeScript files | camelCase with useful boundary suffixes: `getAccount.server.ts`, `accountSchema.ts`. |
| Feature and internal folders | camelCase; name product capabilities rather than generic technical buckets. |
| Public URL segments | lowercase kebab-case; dynamic parameter names use camelCase, such as `[accountId]`. |
| Framework files | Preserve exact conventions: `page.tsx`, `layout.tsx`, `route.ts`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `proxy.ts`. |
| Styles, tests, environment names | `AccountMenu.module.css`, matching `.test.ts`/`.test.tsx`, `accountFlow.spec.ts`; uppercase environment names and kebab-case CSS custom properties follow their native conventions. |

- Prefer `is`, `has`, `can`, or `should` for booleans. Use `handle` for component handlers and `on` for callback props. Do not encode implementation details or meaningless version suffixes in names.
- Prefer named exports; use default exports where Next.js or a tool requires them. Keep imports case-correct on Linux. Avoid vague `data`, `manager`, `common`, `helpers`, and `utils` names for broad modules.

## 6. File size and purposeful code

- **Every human-maintained code file must contain at most 300 lines, including blank lines and comments.** Apply this to application source, styles, tests, scripts, and hand-maintained configuration. Format first, then count; do not compress code to evade the ceiling.
- Set ESLint `max-lines` to error with `{ max: 300, skipBlankLines: false, skipComments: false }`. Add an equivalent physical-line CI check for maintained file types not covered by ESLint. A final newline is not an additional empty line. [S20]
- Exclude only machine-generated files, lockfiles, vendored artifacts, and binary assets through explicit paths with a known generator/source. Do not use broad exclusions that can hide handwritten code. Documentation is outside the code-file ceiling. Expanded policy documentation must remain organized and complete; it must not be compressed to satisfy a code-only limit.
- Split by cohesive responsibility before reaching the limit. Do not create arbitrary `Part1`/`Part2` files or a network of one-line exports. Keep functions short enough to understand as one operation; refactor complexity, not merely line count.
- No unused exports, imports, parameters, states, effects, assets, packages, unreachable branches, duplicate schema definitions, or commented-out code. Comments explain non-obvious intent or constraints; they must remain accurate.
- Treat external input as `unknown` until validated. Avoid `any`, unsafe assertions, non-null assertions used to silence uncertainty, and broad suppression directives. A narrowly documented tooling exception must not weaken a runtime contract.

## 7. Routing and request entry points

- Use App Router file-system routing exclusively for new application work. Do not introduce a parallel Pages Router or a manually maintained route-switching framework. Use route groups for organization and layouts for genuinely shared shells. [S01]
- Keep `page.tsx` and `layout.tsx` focused on composition and route-level data decisions. Put reusable feature behavior outside routing files. Do not create every optional special file for every segment.
- Use `next/link` for internal navigation. Use imperative navigation only for an actual interaction requirement. Validate redirect destinations and URL parameters; never pass unchecked user strings to navigation APIs. [S08]
- Await asynchronous route/request APIs, including `params`, `searchParams`, `cookies()`, and `headers()`, as required by the installed version. Validate their resolved values before use.
- Use `notFound()` for a genuine missing resource and deliberate redirects for actual navigation rules. Do not convert upstream failures into fake 404s. Account for the host/framework's streaming status behavior when testing responses.
- Add `proxy.ts` only for a necessary routing/header concern with a narrow matcher. Keep expensive work out of it. It is not the only authorization layer, an API aggregation service, or a place for a database lookup on every asset request. [S03]
- Route Handlers are public endpoints. Implement only required methods with bounded inputs and deliberate status codes; never expose an unrestricted generic proxy. Do not place `page.tsx` and `route.ts` at the same route endpoint. [S37]

## 8. Server and Client Components

- Default to Server Components. Put `'use client'` only at the smallest useful interactive boundary; a client entry's imported dependency graph can increase browser JavaScript. Keep static page structure and data reads on the server when appropriate. [S02]
- Client Components are for state, browser APIs, and interaction. They may still be prerendered; never assume `'use client'` makes render-time `window`, random values, locale differences, or time-dependent output safe.
- Mark secret-bearing modules and ordinary server adapters with `import 'server-only'`. Pass only minimal serializable data across the server/client boundary; never spread server records or request headers into props. [S10]
- Put providers as deep as their consumers allow. Keep local state local, share navigable filter state through validated URL parameters, and add a global store only for genuine cross-feature client state.
- Calculate derived values during rendering. Use effects to synchronize external systems, not to mirror props, recompute derived state, or fetch data that belongs in server rendering. Clean up subscriptions, timers, listeners, and abortable work. [S24]
- Keep render functions pure. No mutations, cookie writes, analytics side effects, or cache invalidation during rendering. Use stable list keys and immutable updates. Do not suppress hydration warnings to conceal a rendering bug.
- Lazy-load expensive optional interactive features at an effective client boundary. Verify the resulting chunks; dynamic importing a Client Component from a Server Component does not currently guarantee automatic splitting. Use `ssr: false` only for a truly browser-only dependency. [S17]

## 9. Data access, concurrency, and API contracts

- Server Components read the owning API through server-only feature functions directly. They must not HTTP-fetch the application's own Route Handlers. Use Server Actions for UI mutations, not as a general read API that serializes otherwise parallel reads. [S03]
- Use native `fetch` unless a required capability justifies another client. The shared transport, if needed, owns only recurring guarantees such as origin allowlisting, timeouts, error normalization, and credentials; feature adapters own endpoint contracts.
- Validate untrusted payloads at their boundary, including upstream responses. Check status and content type before parsing. Return small typed DTOs; use one schema/contract source and infer types where practical. Never cast JSON into a trusted type and call it validation.
- Start independent requests concurrently using bounded parallelism. Await true dependencies in order. Use `Promise.allSettled` only where partial success is an intentional product state; never use it to hide a failed critical dependency. [S09]
- Eliminate N+1 requests through backend batch endpoints, correctly scoped memoization, or data composition. Do not fetch the same initial data again in a client effect after server rendering. Deduplicate requests within the correct user/request scope.
- Paginate at the data source and request only necessary fields. Default list pages to 20 items with an enforced maximum of 100 unless a measured use case requires a different bound. Do not download an entire collection merely to filter or paginate in the browser.
- Give every outbound request an abortable deadline. Initial project ceilings: 5 seconds for reads and 10 seconds for writes, constrained by a shorter overall route/function deadline. A critical rendering request must meet its performance budget, not merely stay below its timeout.
- No automatic retries by default. A justified retry policy belongs in one layer, stays within the original deadline, uses bounded jitter, and respects `Retry-After`. Never replay a mutation automatically without backend-supported idempotency. Reject retry storms and nested retry mechanisms.
- Allowlist upstream hosts, paths, and forwarded headers. Never construct an upstream host from untrusted input or forward all cookies/authorization headers indiscriminately. Cap response size as well as request size.

## 10. Explicit caching and streaming

- For every data read, record whether it is public cacheable content or request-specific content, its freshness requirement, invalidation owner, and permitted stale window. `fetch` calls are not automatically a durable shared application cache. [S04], [S09]
- Cache appropriate public content with `'use cache'`, an explicit `cacheLife`, and scoped tags where invalidation is needed. Read request APIs outside a cached scope; do not indirectly read them through helpers inside it. [S04], [S07]
- Keep sessions, permissions, account-specific responses, and sensitive data out of shared public caches. This project's default is no persistent shared caching of personalized data. Never derive authorization from a cached UI decision.
- Separate cacheable shell/content from fresh or personalized sections. Stream genuine asynchronous sections through purposeful Suspense boundaries; provide a compact accessible loading state with reserved geometry. Do not wrap everything in Suspense or defer the primary hero unnecessarily. [S04]
- After a committed mutation, invalidate only affected content. Use `updateTag` in Server Actions when immediate read-your-own-writes is required; use `revalidateTag` with an explicit profile when stale-while-revalidate is acceptable. Use `revalidatePath` only when path-level invalidation is appropriate. [S05]
- Do not promise persistence from process memory. For serverless runtime reuse, verify the host's cache handler and cross-instance invalidation; adopt a supported shared/remote cache where it pays for its network cost. Test cold instances, redeploys, and simultaneous misses; use provider-supported request coalescing for expensive popular misses rather than handwritten process locks. [S07]
- Do not mix old `dynamic`, `revalidate`, or `fetchCache` segment recipes into the selected Cache Components model. Follow the current migration/reference guidance when configuration changes. [S06], [S34]
- Do not publicly CDN-cache authenticated HTML, personalized React Server Component payloads, cookies, private responses, or errors. Preserve framework cache variation headers; never apply one global cache header to all routes. Version immutable assets instead of assuming every `public/` file is immutable.

## 11. Mutations, forms, and honest failure states

- Every reachable Server Action and mutation Route Handler must validate input, verify the current session when required, authorize the specific resource/tenant, enforce its abuse policy, and return only safe values. Hidden buttons and action identifiers are not access controls. [S10], [S11]
- Keep mutation actions narrow. Put only asynchronous action exports in a module marked `'use server'`; keep shared types/constants in their appropriate model modules. Backend transaction and idempotency guarantees remain authoritative.
- Model expected validation, conflict, permission, and rate-limit outcomes as typed results. Throw unexpected failures to the appropriate error boundary. Do not return success, an empty collection, or a default object after an upstream failure. [S12]
- Use semantic forms, real labels, field-level feedback, and a clear pending state. Preserve user-entered values on recoverable failure. Disable duplicate submission in the UI and use server-side duplicate protection where side effects warrant it.
- Prefer native form behavior and the supported Server Action form APIs for simple flows; add a form library only when actual complexity warrants it. Optimistic updates require a recoverable operation and an explicit rollback/reconciliation path.
- Use `error.tsx`, `global-error.tsx`, and route loading states only at useful isolation boundaries. Error boundaries do not replace handling failures in event handlers or independent asynchronous callbacks. Follow the installed version's error component props. [S12]
- Keep framework control-flow calls such as redirects outside catch blocks that would swallow them. Log an unexpected failure once with a safe correlation identifier; show a useful message without stack traces or sensitive internals.
- A valid empty dataset gets a truthful empty state. A missing optional value gets its documented UI treatment. An unavailable service gets an error state. Never merge these distinct cases into one silent fallback.

## 12. Serverless deployment and resource discipline

- Deploy through a managed Next.js serverless integration or a verified adapter supporting the selected rendering, actions, streaming, caching, and image features. Static export is a different deployment model and cannot replace required server execution. [S13]
- Functions must be stateless with respect to correctness: no process-local sessions, authoritative cache, locks, rate counters, durable jobs, or filesystem persistence. Reusing a safe SDK client on a warm instance is allowed; relying on warm-instance survival is not.
- Place functions close to their primary upstream API/cache and serve public assets through a CDN. Avoid unnecessary cross-region hops. Multi-region reads, rate limits, and invalidation need explicit consistency behavior.
- Keep imports and function packages small. Never run heavy image processing, PDF generation, large exports, CPU-bound loops, or batch jobs inside page rendering. Use the owning backend/job system for durable work.
- Do not run custom WebSocket servers, cron timers, or unawaited fire-and-forget business operations inside request functions. Use a managed real-time/queue service only if the feature requires one. Platform continuation hooks are not durable job queues.
- Configure body limits, function deadlines, memory, and concurrency against the actual host's documented limits. Apply admission controls before expensive work. Load-test expected peak and a defined burst; serverless autoscaling must not overwhelm upstream services.
- Upload large user files directly to controlled object storage using short-lived scoped authorization. Enforce file size/type/access rules at the trusted service and store references; do not relay large binaries through frontend functions without a real requirement.
- Missing required configuration must fail build or initialization at the correct phase. Never default production endpoints to localhost, development keys, or demo mode. Separate development, preview, and production secrets and data.

## 13. Security and configuration

- Keep secrets server-side; treat every `NEXT_PUBLIC_` value as public and potentially embedded at build time. Validate server configuration separately from browser configuration. Commit only a documented secret-free environment example, never real credentials.
- Use a maintained authentication integration or the existing backend's supported session flow. Session cookies must use appropriate `HttpOnly`, `Secure`, `SameSite`, path, and lifetime settings. Do not store session secrets in localStorage. [S11]
- Authenticate and authorize at the data/mutation boundary, including ownership and tenant checks. Keep server responses minimal. Clear or reconcile private client state on logout and account changes; test back navigation with preserved route state.
- Keep Server Action origin protection intact. Apply CSRF protection to cookie-authenticated mutations outside that mechanism. Use explicit CORS origins only when cross-origin access is required; CORS does not provide authorization. [S10]
- Escape ordinary text through React. Render rich HTML only through a vetted sanitization boundary with an explicit allowed content model. Validate external links and redirect schemes. Do not trust uploaded SVG or HTML as safe content.
- Define and test security headers: CSP, appropriate framing restrictions, MIME sniffing protection, referrer policy, and transport policy for the actual deployment. Keep production `unsafe-eval` disabled. Never copy a CSP that breaks required framework scripts.
- Choose CSP together with rendering. Per-request nonces require dynamic rendering and conflict with a reusable PPR static shell. A strict nonce requirement requires a deliberate architecture decision and measured performance impact; never cache and reuse a nonce or silently weaken CSP. [S14]
- Allowlist image source hosts/paths and redirects. Disallow private-address fetching and unsafe SVG handling unless a reviewed requirement justifies them; bound transformation cost. [S15]
- Redact credentials, cookies, personal data, and raw payloads from logs and telemetry. Do not expose source maps publicly when they disclose sensitive implementation details. Audit dependencies and apply supported security updates promptly.

## 14. Distributed rate limiting and abuse prevention

- Enforce rate limits at server-side operation entry points, including Server Actions, and keep the backend's authoritative limits. Browser debouncing and disabled buttons only improve UX. Use host-level protection for coarse abuse plus one operation-level policy where needed. [S03]
- Use an atomic managed shared store or a platform limiter with equivalent guarantees across instances. No `Map`, process memory, local file, or non-atomic read-then-write counter. Counter increments and expiry must be atomic; define multi-region consistency. [S26]
- Scope keys by environment, operation, and authenticated principal/tenant where available. For anonymous traffic, trust only the host-verified client address; never arbitrary forwarded headers. Avoid raw personal identifiers in keys. Include protections against distributed account abuse and shared-IP false positives.
- Maintain explicit policies for each exposed expensive operation: algorithm, limit, window, key, timeout, failure behavior, and owner. Start with the following project defaults only where those operations exist; tune from measured traffic and backend/provider limits.

| Operation | Initial policy |
| --- | --- |
| Public search/read endpoint with nontrivial cost | Token bucket: 60 requests/minute/principal or verified anonymous IP, burst capacity 10. |
| Contact or lead submission | Sliding window: 5 submissions/10 minutes/verified IP; add deduplication and aggregate service limits. |
| Ordinary authenticated mutation | Token bucket: 30 requests/minute/principal, burst capacity 5; stricter limits for costly operations. |
| Login, OTP, password reset, paid or destructive action | Use the owning identity/backend policy plus documented account, IP, tenant, and cost limits; do not invent a universal authentication threshold. |

- Route Handlers return HTTP `429` with `Retry-After` for an exceeded quota. Server Actions return a typed limited result with retry timing through their supported response mechanism; do not claim to set arbitrary HTTP status through a plain action return. [S27]
- If the limiter is unavailable, protected operations fail closed with a service-unavailable outcome, not a false quota-exceeded or success result. Disable provider defaults that silently fail open. Public CDN content should not depend on a mutation limiter.
- Keep limiter checks bounded; do not sleep inside a function to enforce a limit. Record aggregate rejection/error rates. Test simultaneous requests across independent instances, expiry, isolation, forged headers, and store outages before launch.

## 15. Image and media optimization

- Use `next/image` for content raster images with a supported optimization service. Supply dimensions or a constrained `fill` container, accurate `sizes`, and meaningful alt text; decorative images use empty alt text. Verify the selected resource at real viewport sizes. [S16]
- Use Sharp at asset preparation/upload time when original media needs resizing or format conversion. Use SVGO for trusted vector assets. Preserve necessary transparency, color, and accessibility; optimization is not sanitization. Do not ship these processing tools to the browser. [S28], [S29]
- Use one delivery/transformation pipeline: managed Next.js optimization, or an approved image CDN with the appropriate custom loader. Avoid repeatedly transcoding an already optimized derivative through multiple services.
- Default photos to WebP; add AVIF after comparing size and cold transformation latency. As project policy, allow quality 60 and 75 initially; require visible benefit within budget for higher quality. [S15]
- Never lazy-load the confirmed LCP image. Prefer a deliberate eager/high-priority strategy; use `preload` only where earlier discovery is needed. Do not combine `preload` with `loading` or `fetchPriority`, or preload every possible hero variant. Avoid deprecated `priority`. [S15]
- Lazy-load offscreen media. Reserve aspect ratios, including for video. Keep critical imagery discoverable in server-rendered markup; do not hide it behind JavaScript, a slider initialization, or a CSS download when ordinary image markup suffices. [S35]
- Use versioned URLs or static imports for immutable media. Verify CDN format negotiation and cache behavior, including first transformation and cache hits. [S15]
- Project asset budgets: mobile LCP image at most 120 KiB, desktop LCP image at most 200 KiB, and a card thumbnail at most 40 KiB at its delivered dimensions. Crop and simplify before raising quality or dimensions; do not serve oversized originals to small slots.
- No decorative autoplay video, animated GIF, WebGL scene, or large canvas dependency in the initial critical path. Load a required heavy experience after user intent and preserve a useful lightweight page. Use an approved real poster for video; no fabricated media to hide missing assets.
- Do not install blur-placeholder libraries by default or embed large base64 assets in HTML. Reserved layout is sufficient unless a measured UX need justifies a tiny preview. A legitimate image-loading preview is not permission to ship fake product content.

## 16. CSS, fonts, scripts, and browser work

- Build mobile-first responsive layouts with design tokens, CSS layout primitives, and scoped styles. Keep global CSS limited to tokens, reset/base rules, and true application-wide styling. Avoid broad selectors, specificity wars, and routine `!important` overrides.
- Prefer system fonts or `next/font`, self-hosted when custom fonts are required. Use only necessary subsets and weights; choose a readable loading strategy and metric-compatible fallback to control layout shifts. No runtime font-provider stylesheet requests. [S18]
- Do not block initial rendering on animation, analytics, chat widgets, social embeds, or consent-dependent scripts. Load necessary third-party code with the appropriate `next/script` strategy and consent behavior; measure its actual cost. [S36]
- Use CSS for simple transitions and respect reduced-motion preferences. Prefer transform/opacity effects. Avoid continuous scroll handlers, layout thrashing, unbounded DOM lists, and main-thread loops; virtualize only when a real large-list use case requires it.
- Keep link prefetching useful but bounded. Disable it on large low-probability link grids or when measured traffic waste warrants it; do not preload an entire catalog. Optional connection hints must enhance an already lightweight page, not determine whether the page works. [S08]
- Paginate and progressively reveal optional content. Do not add a service worker, offline synchronization, global state framework, animation library, or client query library until a real requirement justifies its lifecycle and maintenance cost.

## 17. Performance budgets and slow-network acceptance

The following are enforceable initial project budgets, not framework guarantees. Measure the actual production deployment, cold and warm caches, real responsive variants, and representative content. Core Web Vitals field targets use the 75th percentile separately for mobile and desktop. [S19]

| Measure | Required target or ceiling |
| --- | --- |
| Field LCP / INP / CLS | LCP ≤ 2.5 s; INP ≤ 200 ms; CLS ≤ 0.1. |
| Initial route JavaScript | ≤ 150 KiB compressed, including framework, shared, route, and initially fetched third-party scripts. |
| Initial CSS / fonts | ≤ 40 KiB CSS and ≤ 80 KiB fonts transferred; fewer files and bytes are preferred. |
| Initial route total | ≤ 500 KiB transferred across HTML, RSC, scripts, styles, fonts, media, and automatic prefetches before interaction/scroll. |
| Initial HTML plus RSC | ≤ 100 KiB compressed; include embedded payloads and streamed data, not only the HTML shell. |
| Application long tasks | Investigate every application-attributable task over 50 ms; no unbounded synchronous work on interaction paths. |
| Ordinary server reads at expected peak | p95 ≤ 500 ms warm and ≤ 1,500 ms cold, including upstream work but excluding browser-to-host network time; measure each separately. |
| Regular mobile lab profile | 1.6 Mbps down, 750 Kbps up, 150 ms RTT, 4× CPU slowdown; LCP ≤ 2.5 s and CLS ≤ 0.1. |
| Slow-network lab profile | 400 Kbps down/up, 400 ms RTT, 4× CPU slowdown; meaningful main content ≤ 3 s and LCP ≤ 5 s. |

- Use a fixed browser/tool version, 390×844 viewport, representative device, no extensions, and a fresh browser cache. Measure three runs per representative route and report the median plus failures. Test 360-pixel layouts separately. Do not treat a device-specific CPU slowdown as identical across machines.
- Measure initial-route transfer until network activity settles without interaction; cap the observation at 10 seconds and count all resources initiated in that interval, including their full encoded body sizes. Deferred background work must be reported separately, never hidden to pass a budget.
- Throttled tests must show useful content before all enhancements load, responsive controls, stable layout, and bounded pending/error states. Test navigation, image loading, and an actual mutation under delay, disconnection, and upstream failure. Preserve inputs; do not silently queue non-idempotent writes.
- Use Lighthouse and DevTools traces for lab diagnosis and real-user monitoring for field INP/LCP/CLS. A Lighthouse score alone is not release evidence, and lab Total Blocking Time is not a substitute for field INP. [S19], [S30]
- Traffic, network outages, and device limits prevent a universal speed guarantee. Release only against measured budgets; if a route cannot meet them, reduce payload/work or record an explicit product decision before changing its budget. Never silently loosen a gate.

## 18. Accessibility, responsive behavior, and SEO

- Target WCAG 2.2 AA with semantic HTML, keyboard operation, visible unobscured focus, correct names/labels, sufficient contrast, useful error announcements, and accessible dialogs. Include manual keyboard and screen-reader checks; automated audits alone do not establish conformance. [S25]
- Keep text as real text, heading hierarchy meaningful, and actions as buttons. Preserve zoom and reflow. Verify narrow phones, tablets, desktops, large text, reduced motion, and touch input; no hover-only essential controls or horizontal overflow.
- Provide correct page language, unique metadata, canonical URLs, social metadata, and appropriate sitemap/robots behavior using App Router metadata conventions. Reuse underlying reads when metadata and content need the same data. [S31]
- Structured data must reflect real visible content. Handle missing pages and redirects intentionally. Protect previews and private areas; `noindex` and robots rules are discovery controls, not security controls. Avoid client-only rendering of essential indexable content.

## 19. Verification, tooling, and release gates

- CI must run real, failure-producing checks: frozen install; format check; lint with zero warnings; 300-line and import-boundary checks; Next.js route type generation and TypeScript checking; relevant tests; production build; production browser checks; and applicable asset/performance budgets. `next build` does not replace a separate lint step. [S21], [S32]
- Suggested actual commands for the pinned pnpm setup are `pnpm install --frozen-lockfile`, `pnpm exec eslint . --max-warnings 0`, `pnpm exec next typegen`, `pnpm exec tsc --noEmit`, and `pnpm exec next build`. Wire project-specific checks to implemented scripts; never create a script that simply exits successfully.
- Use the installed Next.js Turbopack analyzer (`pnpm exec next analyze --output` on the reviewed release) to inspect real client/server import chains and route sizes. `@next/bundle-analyzer` is for Webpack; do not claim it measured a Turbopack deployment. [S23]
- Use unit tests for meaningful pure transformations and validation; integration tests for contracts, permission boundaries, mutation errors, cache isolation, and rate limits; Playwright for critical user journeys against the production build and deployed preview. Prefer behavior assertions over snapshots of implementation details. [S33]
- Do not add ceremonial tests for trivial styles or to inflate coverage. Do test security-sensitive negative paths, concurrent mutations, stale data after writes, cross-user leakage, logout/back navigation, and actual slow-network failure behavior where applicable.
- Record cold/warm function latency, upstream latency, cache hits, transformation misses, error rate, rate-limit rejection rate, and function cost with privacy-safe telemetry. Define alert owners and actionable thresholds from the real operating target.
- Release only when all applicable checks pass, no fake content or unfinished controls remain, configuration is verified, accessibility checks are complete, and the real provider integration works. Keep deployment artifacts reproducible and a tested rollback path compatible with backend changes.
- Every completion report must identify what changed, how it was verified, the measured performance impact when relevant, and any remaining blocker. Never state that a test, integration, optimization, or deployment succeeded without evidence.

## 20. Enterprise production controls — T001–T111

This control catalog is normative and covers every requested topic exactly once, using the same T001–T111 IDs in both documents. Apply each rule at its owning boundary together with the detailed baseline rules above. A topic being listed is not an instruction to install another product or create unused code.

- Maintain a project control record with each ID, applicability, accountable owner, implementation/platform responsibility, evidence, and last review. Use implemented, platform-provided, or not applicable with a concrete reason; missing required capability/evidence is a release blocker. Do not mark a required safeguard not applicable merely because it is difficult.
- Managed serverless remains the deployment default. Docker, Kubernetes, Helm, service meshes, sharding, multi-region writers, distributed transactions, and additional transports require a real requirement, measured tradeoff, supported platform, and operating owner before adoption. Provider-managed responsibilities still require capability verification.
- Keep one purposeful implementation per responsibility. Select the appropriate release strategy and live-update transport for each workload; do not build every option or automatic transport/provider fallback chains. Failure must remain explicit, bounded, observable, and recoverable.
- Preserve the 300-line ceiling for maintained code, Dockerfiles, CI configuration, Terraform, Kubernetes/Helm files, tests, SQL, and operational scripts. Split by responsibility; documentation and explicitly controlled generated/lock/vendor artifacts retain their stated exemptions.
- Existing numerical performance and timeout budgets remain in force. A live stream, long poll, migration, or durable job needs a separately documented bounded contract; it cannot silently raise ordinary request deadlines. Values and architecture choices here are project policy, not universal vendor guarantees.
- Never claim that this catalog proves zero slow queries, zero outages, or enterprise readiness. Release requires the applicable evidence, including failure/recovery behavior and actual provider integration.

| Ownership boundary | Required contract |
| --- | --- |
| Browser / Next.js | Accessible UI, rendering, safe sessions, BFF adaptation, stable command identity, useful slow-network behavior, and truthful operation status. |
| Node.js backend | Authorization, domain invariants, transactions, authoritative pricing/payments, durable jobs, and reconciliation. |
| PostgreSQL / messaging | Explicit durability, ordering, deduplication, retention, consistency, resource limits, and recovery. |
| Platform / operations | Ingress, certificates, deployment, compute/network limits, secrets/IAM, backups, observability, and incident ownership. |

### 20.1. Backend, APIs & Infrastructure — T001–T013

- **T001 — Rate Limiting.** Enforce section 14 at exposed actions/BFF routes and preserve the backend's authoritative policy. Share verified identity and quota meaning; avoid charging one request twice against the same quota. Show retry timing without resubmitting automatically.
- **T002 — Caching.** Document browser, Router, Next.js server, API, and CDN caches separately. Each has a scope, freshness bound, owner, and invalidation path. Cache public data deliberately; verify private data never crosses users, tenants, locales, or logout boundaries.
- **T003 — Load Balancing.** Use the hosting platform's load balancer. Requests must work across healthy instances without process-local session assumptions. Test HTML, RSC navigation, Server Actions, images, and stream reconnection through the actual balancer; browser code must not pick internal servers.
- **T004 — Reverse Proxies.** Keep infrastructure proxies distinct from Next.js proxy.ts. Preserve validated host/origin and framework variation headers, enforce byte/time limits, and test streaming through buffering/compression layers. Trust forwarded headers only from known ingress. [E01]
- **T005 — API Gateways.** Call a stable public/BFF contract. Add a gateway only for real routing, policy, or API-management needs; it must preserve errors, correlation IDs, and idempotency keys. Keep public static assets on their appropriate CDN path.
- **T006 — CI/CD.** Run section 19 gates on the production artifact and record its commit, dependencies, public build configuration, and test evidence. Use scoped deployment identities and isolated previews. Promote the tested artifact; runtime variables cannot rewrite already bundled NEXT_PUBLIC_ values.
- **T007 — Docker.** Use Docker when the chosen adapter/container host requires it. Build in stages, pin a trusted supported base digest with a patch-update process, run unprivileged, and include only runtime files. Define necessary writable cache/temp paths and verify image optimization and shutdown. [E02]
- **T008 — Kubernetes.** Managed serverless remains the default. If Kubernetes is deliberately selected, test the Next.js adapter/container, cache coordination, security context, requests/limits, disruption behavior, and probes. Record cluster/platform ownership; do not add cluster administration to browser code. [E03]
- **T009 — Service Discovery.** Discover backend services only in server-side adapters through configured platform names/endpoints. Do not embed Pod IPs, private topology, or a homemade registry in the browser. Test endpoint replacement and bounded DNS failures without alternate-host fallbacks.
- **T010 — Circuit Breakers.** Add a breaker at a measured failing dependency boundary only when useful; do not create one per component. Define open/half-open behavior, bounded recovery probes, and a truthful unavailable/pending UI. Browser state cannot establish a distributed circuit.
- **T011 — Timeouts.** Retain 5-second read/10-second write ceilings, constrained by shorter route deadlines. Include DNS, connection, headers, and body work where supported. Abort obsolete reads; an aborted write requires status reconciliation. Real-time endpoints need a separate explicit lifetime/heartbeat contract.
- **T012 — Retries.** Automatic retries remain off by default. Enable only documented transient, retry-safe requests in one layer; keep the original command key and deadline. Honor Retry-After and stop on authentication/validation failures, unmount, or user cancellation. Surface unresolved writes.
- **T013 — Exponential Backoff.** For an approved retry/reconnect policy, use capped exponential backoff with jitter and a finite budget; never synchronize every client on a fixed interval. Respect server retry timing and preserve form/operation state. No sleeping frontend serverless invocations. [E09]

### 20.2. Messaging, Distributed Systems & Real-Time Communication — T014–T024

- **T014 — Idempotency.** Use one stable key per logical mutation, preserved through BFF forwarding, duplicate clicks, refresh recovery, and retry. Recover the backend operation after an uncertain result. Different tabs acting on one checkout must share its server intent; disabled buttons provide UX only.
- **T015 — Message Queues.** Submit an authorized command through the backend and display its durable operation ID/status. Never connect the browser to a private broker or interpret accepted as completed. Persist only the recovery identifiers and user data permitted by the product's privacy policy.
- **T016 — Pub/Sub.** Use authenticated, authorized subscriptions only for needed live updates. Treat notifications as hints unless a replay contract proves completeness; refetch the authoritative snapshot after a gap. Subscription cleanup and tenant changes must revoke old access.
- **T017 — Event-Driven Architecture.** Apply versioned UI events through feature adapters, deduplicate event IDs, and reconcile with server versions. Do not turn every local UI interaction into a broker event or create a global event bus for ordinary parent/child state.
- **T018 — Distributed Transactions.** A sequence of frontend requests cannot form an atomic transaction. Request one owning backend workflow and display its durable state, including incomplete or compensating steps. Do not implement browser-driven rollback by blindly calling inverse APIs.
- **T019 — Saga Pattern.** Render the backend's workflow state, pending compensation, actionable failure, and safe retry/review actions. Do not promise that cancellation instantly reverses completed external steps or present partial success as a complete purchase.
- **T020 — Dead Letter Queues.** Provide authorized operational views only when needed, with redacted failure details and accurate pending/failed status. Replay actions call audited backend commands; the UI must not erase deduplication records or relabel a quarantined operation as successful.
- **T021 — Cron Jobs.** Use the owning scheduler for actual scheduled business work. The browser and Next.js request process must not run recurring jobs. Administrative scheduling screens must show timezone, next run, misfire behavior, and authorized history without treating the browser clock as authoritative.
- **T022 — WebSockets.** Use only for required bidirectional updates and a host that supports the connection lifecycle. Authenticate safely, reconnect with bounded jitter, resume/refetch after gaps, and clean up on unmount/logout. Cap buffered messages; native WebSocket lacks automatic receive backpressure. [E12]
- **T023 — Long Polling.** Choose long polling only when it fits the product and host. Keep one outstanding request per subscription, use a cursor/version, cancel obsolete work, and back off empty/error loops. A separately documented poll deadline may exceed ordinary reads; never silently add transport fallbacks.
- **T024 — Server-Sent Events.** Use SSE for required server-to-browser streams; implement cleanup, deduplication, authorized resume, and gap recovery. Native EventSource cannot set arbitrary Authorization headers: use a supported same-origin session or an intentional fetch-stream design, never credentials in URLs. [E11]

### 20.3. Databases, Concurrency & Memory — T025–T044

- **T025 — Database Indexing.** Expose only backend-supported filters/sorts and bounded pages. Every high-traffic search/list journey must have backend index/access-path evidence; client-side filtering of a downloaded table is prohibited. Include largest-tenant cases in acceptance tests.
- **T026 — Query Optimization.** Optimize the end-to-end data contract: required fields, pagination, parallel independent reads, and no duplicate hydration fetch. Correlate slow routes with backend traces instead of hiding latency behind spinners or larger timeouts.
- **T027 — N+1 Queries.** Set a bounded API-call count per user journey. Batch independent resource reads through an intentional endpoint and reuse appropriately scoped server data; do not fetch once per rendered card or after already receiving its initial data.
- **T028 — Connection Pooling.** Keep database pools in the backend. Reuse supported outbound HTTP clients only on the server, with bounded connections and idle time. Browser requests and frontend autoscaling must fit the backend's admission budget.
- **T029 — Read Replicas.** Use API freshness contracts, not replica hostnames. After mutation, reconcile against a path that provides the required read-your-own-writes behavior. Do not display stale replica state as proof that a payment failed or permission remains valid.
- **T030 — Sharding.** Keep routing and shard identifiers behind backend contracts. Use stable business IDs/cursors and test tenant migration without missing or duplicated UI records. A frontend feature must not scatter requests across database shards.
- **T031 — Partitioning.** Follow bounded date/filter contracts and server cursors. Do not implement partition routing or join all partitions in the browser. Confirm retention changes produce honest archived/missing states rather than silently incomplete totals.
- **T032 — Replication.** Treat durability and replica freshness as backend guarantees to verify, not infer from a region label or successful optimistic update. Test delayed read models and restore the authoritative state after reconnect.
- **T033 — Leader Election.** Use a single backend operation for exclusive work. A browser tab leader may reduce redundant subscriptions but cannot own payments, inventory, or scheduled-job correctness. Refresh, suspension, and multiple devices invalidate such assumptions.
- **T034 — CAP Theorem.** For a network partition, display the endpoint's declared unavailable, pending, or stale state. Do not silently switch a failed mutation to another regional writer or describe a stale view as strongly consistent.
- **T035 — Eventual Consistency.** Show freshness/version information where delays affect decisions and distinguish durable acceptance from completion. Define a bounded refresh/resume plan and visible unresolved state; do not poll indefinitely or invent final totals while projections catch up.
- **T036 — Optimistic Locking.** Send the resource version/ETag for edits and handle a conflict by preserving the user's input and showing the current server state. Never silently overwrite a concurrent edit. A new edited intent needs the correct new command identity.
- **T037 — Pessimistic Locking.** Represent a reservation with an explicit backend expiry/status. Do not keep a server transaction open while a form is being completed, and do not describe a disabled button as a database lock.
- **T038 — Distributed Locks.** Browser flags, localStorage locks, and in-memory BFF mutexes may coordinate UX only. Protected operations must rely on backend constraints and lease/fencing semantics; show a bounded busy/pending state when ownership is unresolved.
- **T039 — Race Conditions.** Test rapid double clicks, overlapping reads, tab/account changes, unmount, and delayed responses. Apply only results belonging to the current request/resource/version. Aborting an obsolete read must not cancel or recreate a durable financial intent.
- **T040 — Deadlocks.** Expose a recoverable operation state and retain command identity; do not multiply backend transaction retries from the UI. Concurrent editing tests must ensure contention produces bounded feedback without losing form data.
- **T041 — Memory Leaks.** Run repeated production-build navigation, modal, subscription, and account-switch cycles. Verify timers, observers, listeners, abort controllers, blobs, and large references are released; bound client caches. Use heap evidence for sustained growth, not a single heap reading.
- **T042 — Garbage Collection.** Reduce unnecessary allocations, retained DOM trees, and large render-time transformations. Measure interaction long tasks and memory pressure on representative devices. Do not add manual collection tricks or large memoization caches as a blanket optimization.
- **T043 — Thread Safety.** Keep React updates on the owning UI thread and use bounded Web Workers only for justified CPU work. Prefer message passing and clear ownership; do not share user-specific module state across server-rendered requests.
- **T044 — Backpressure.** Bound incoming live messages, outgoing actions, rendered items, and retained updates. Coalesce only safely replaceable state, pause optional work, and recover a snapshot after a deliberate gap. Never buffer critical commands indefinitely in the browser.

### 20.4. Scaling, CDN & Caching — T045–T050

- **T045 — Autoscaling.** Coordinate frontend concurrency with backend limits and image/cache-miss capacity. Measure cold starts and sudden global invalidations; a client retry storm must not become an autoscaling strategy. Record provider scaling limits and cost ceilings.
- **T046 — Horizontal Scaling.** Verify that sessions, invalidation, assets, and Server Actions remain correct across replicas. Do not rely on warm process state. Test a user journey while instances are added and removed, including an open form from an older deployment.
- **T047 — Vertical Scaling.** Choose runtime memory/CPU from measured cold latency, rendering time, and cost per successful route. Re-run slow-device/network checks after changes; more server memory does not reduce an oversized browser bundle.
- **T048 — CDN.** Deliver immutable assets and approved image derivatives from the CDN; preserve cache variation and security headers. Test cache hits, misses, purge, responsive images, and old assets after deployment. Do not send personalized HTML/RSC through a public cache. [E40]
- **T049 — Edge Caching.** Define cache keys using only required normalized dimensions and prove user/tenant/locale isolation. Edge caching is distinct from choosing an Edge JavaScript runtime; keep the selected Node-compatible Cache Components deployment. Test CDN, browser, and Next.js cache interaction.
- **T050 — Cache Invalidation.** After a confirmed mutation, invalidate/refetch affected paths/tags and reconcile client state. Verify all instances and CDN variants converge within the declared bound. A local refresh is not proof of global invalidation.

### 20.5. Deployment & Release Engineering — T051–T057

- **T051 — Feature Flags.** Give each production flag an owner, purpose, typed value, expiry/removal plan, and tested enabled/disabled behavior. Keep server/client assignment consistent to avoid hydration drift. Flags never grant authorization; a missing provider/configuration must not silently activate a critical feature. [E18]
- **T052 — Blue-Green Deployment.** If selected, verify both environments against the same supported API contract and retain old static assets for active sessions. Switch traffic with health and error gates; test open forms, Server Actions, and navigation across the switch.
- **T053 — Canary Releases.** Use stable cohorts and a predeclared exposure schedule, observation duration/sample, and abort threshold. Compare real user errors, LCP/INP, mutation completion, and API compatibility against control. Do not randomly switch a user between incompatible builds.
- **T054 — Rolling Deployments.** Maintain compatibility for active old clients, retain referenced assets, and test Server Action/build skew. Where applicable, configure the supported deployment identifier and consistent action-encryption material for participating replicas; do not assume a shared key fixes incompatible action code. [E01]
- **T055 — Rollbacks.** Keep a tested known-good artifact and configuration/flag state. Rollback must preserve sessions where supported, recover command status, and retain required assets. Protect unsaved form data across a necessary reload; never replay a payment just to restore the UI.
- **T056 — Health Checks.** Distinguish platform health from a real customer journey. Monitor a cheap server check and separate synthetic navigation/rendering/auth checks; a cached homepage alone cannot prove actions or APIs work. Do not execute actual payments as a routine health check.
- **T057 — Liveness & Readiness Probes.** When hosting exposes probes, readiness means the instance can serve its required frontend work, liveness identifies a stuck process, and startup allows legitimate boot time. Verify load-balancer removal and drain behavior; use managed equivalents on serverless platforms. [E05]

### 20.6. Monitoring & Observability — T058–T066

- **T058 — Monitoring.** Monitor public journeys, authenticated actions, live updates, assets, and slow-network behavior by release and region. Combine synthetic checks with privacy-safe real-user data; server availability alone does not show that users can complete a task.
- **T059 — Logging.** Use structured, redacted server logs and controlled client error reporting. Include safe release/request/operation identifiers, not raw forms, tokens, cookies, or sensitive URLs. Rate-limit repetitive errors and protect source maps used for diagnosis.
- **T060 — Distributed Tracing.** Correlate browser/BFF/backend work where privacy policy permits, using supported trace propagation and release identity. Do not put secrets or personal data in baggage, URLs, or span names. Incoming trace headers are observability data, never authorization.
- **T061 — Metrics.** Record route-level field performance, failed actions, stream reconnects, and accepted-versus-completed operations. Use bounded dimensions such as route template/release; avoid user IDs and raw URLs as labels. Report missing telemetry and sampling limitations.
- **T062 — Alerts.** Page for actionable user impact or fast error-budget burn and route to an accountable owner. Separate low-urgency performance trends from incidents. Include affected journey, release, evidence, and recovery steps; test alert delivery.
- **T063 — SLOs (Service Level Objectives).** Define targets and windows for successful user journeys and latency, alongside section 17 performance budgets. Record eligible users/requests, network cohorts, exclusions, and ownership. Keep public availability claims consistent with measured service and support commitments.
- **T064 — SLIs (Service Level Indicators).** Specify the actual measurement: for example, successful submitted forms divided by eligible attempts, plus time to usable content and confirmed outcome. Define handling of abandonment, retries, duplicates, and missing samples; use synthetic and field evidence appropriately.
- **T065 — Error Budgets.** Translate the agreed SLO into an allowed failure budget over its window and review burn before releases. Exhaustion prioritizes reliability work and restricts risky changes under the incident/release policy; do not change exclusions simply to recover the budget.
- **T066 — Observability.** A reviewer must be able to trace a slow or failed user action from its route/release to the owning API and outcome without exposing private data. Use the minimum telemetry that answers real operational questions; avoid an SDK per widget.

### 20.7. Security & Authentication — T067–T080

- **T067 — Secrets Management.** Keep credentials out of browser bundles, public variables, URLs, source maps, and artifacts. Use server-side secret injection and a rotation/revocation plan; separate environment access. Verify obsolete values stop working, including action-encryption material when self-hosting requires it.
- **T068 — IAM (Identity and Access Management).** Separate build, preview, deploy, runtime, and human roles. Prefer short-lived deployment identity and least privilege; a frontend runtime must not administer databases, brokers, or the account. Review production access and protect administrative UI actions server-side.
- **T069 — OAuth.** Use a maintained OAuth/OIDC integration with authorization code plus PKCE, redirect allowlists, state, and OIDC nonce when applicable. Prefer a server session/BFF boundary; never ship a client secret. Test login errors, replay, logout, and account switching. [E22]
- **T070 — JWT Rotation.** Treat access-token expiry, refresh-token rotation, and signing-key rotation as different lifecycles. Let the auth integration coordinate concurrent refreshes; handle revoked/expired sessions honestly while preserving non-sensitive form state. Decoding a JWT in the browser is not verification.
- **T071 — TLS.** Serve HTTPS and secure WebSocket endpoints, prevent mixed content, and test certificate renewal. Apply HSTS only for a verified HTTPS domain/subdomain policy. Never disable certificate checks in server adapters to solve a deployment error.
- **T072 — Encryption at Rest.** Minimize persistent sensitive browser data; localStorage/IndexedDB is not a secret vault. Verify the platform protects sensitive build artifacts, server logs, cache contents, and uploads with controlled keys/access. Encryption does not justify unnecessary collection.
- **T073 — Encryption in Transit.** Trace the full browser → CDN/gateway → Next.js → backend path. TLS termination at the edge must not silently leave a sensitive origin hop unprotected. Keep credentials in approved headers/cookies and prevent accidental downgrade or cross-host forwarding.
- **T074 — WAF (Web Application Firewall).** Use provider edge rules where appropriate and verify forms, uploads, actions, RSC navigation, and live streams remain functional. Record false positives and narrow exceptions; WAF rules do not replace escaping, validation, or authorization.
- **T075 — DDoS Protection.** Use managed network/edge protection, cache public assets, and keep expensive operations behind quotas. Test accessible challenge/error states if challenges are used. Avoid forcing all static traffic through costly functions or exposing an unprotected origin.
- **T076 — CORS.** Prefer same-origin application calls. For required cross-origin APIs use explicit approved origins, methods, headers, and credential rules; test preflight and error responses. Never combine credentialed access with wildcard origins or confuse CORS with authorization.
- **T077 — CSRF.** Keep Server Action origin protections and the session library's CSRF controls intact. Use appropriate Secure/HttpOnly/SameSite cookies and token/origin checks for other cookie-authenticated mutations. Test forged origins through actual proxies; GET must not mutate business state.
- **T078 — SQL Injection.** Keep SQL and database credentials out of the frontend. Validate UI/BFF filters and sort choices against the public API contract; string escaping in a form cannot replace backend parameterization. Include malicious filter/sort inputs in contract tests.
- **T079 — XSS (Cross-Site Scripting).** Use React's safe text rendering and a reviewed sanitizer for required rich HTML. Validate URL schemes, avoid unsafe HTML/script interpolation, and test stored/reflected payloads, SVG, and third-party scripts. CSP is additional defense; it cannot repair an unsafe rendering boundary.
- **T080 — SSRF (Server-Side Request Forgery).** Restrict image loaders, URL previews, downloads, and BFF destinations to intended sources. Never expose a generic URL-fetch route. Validate redirects and resolved destinations; block metadata/private-network access and bound content size, duration, and transformation cost.

### 20.8. Database Maintenance & System Reliability — T081–T090

- **T081 — Database Migrations.** Deploy UI/API compatibility in the agreed expand/contract order. Do not put migrations in Next.js startup or builds, or require a destructive backend change before old browser sessions can finish. Verify rollback-compatible reads and writes.
- **T082 — Schema Versioning.** Version shared API/event contracts and validate generated clients against supported backend versions. Do not duplicate incompatible schemas inside features; preserve a clear migration path for active browser sessions and locally retained non-sensitive state.
- **T083 — Disaster Recovery.** Record how to restore deploy artifacts, configuration, certificates/DNS access, approved assets, and routes with backend recovery. Exercise critical user journeys after restoration, including uncertain operations. A working static homepage is not proof of recovered purchases/accounts.
- **T084 — Backups.** Keep source, reproducible artifact references, required content/assets, and platform configuration recoverable under their owner. Do not make browser storage the only copy of accepted user work. Verify backend restore evidence for the journeys the frontend exposes.
- **T085 — Failover.** Use the configured service entry point and preserve operation identity across interruption. Show bounded pending/unavailable states; do not invent an alternate API/payment host. Test DNS/connection turnover, stream resume, and read-your-own-writes behavior after recovery.
- **T086 — Multi-Region Deployment.** Start with global CDN delivery and place server work near its owning API. Add regional execution only for a stated latency/resilience/data-location need; test cache/session/flag behavior. Do not route each payment attempt to whichever region responds first.
- **T087 — Chaos Engineering.** Inject controlled delays, disconnects, stale responses, auth expiry, unavailable assets, and stream gaps in staging. Verify forms survive, accepted commands recover, and UI outcomes remain truthful. Production experiments need explicit scope, stop conditions, and accountable ownership.
- **T088 — Cost Optimization.** Track bytes, function invocations/duration, image transformations, cache misses, prefetching, third-party scripts, and telemetry per useful journey. Remove waste while maintaining measured UX/security targets; do not add warm-up traffic or a new cache without cost evidence.
- **T089 — Cold Starts.** Measure cold and warm production invocation separately by region and route. Minimize packages and synchronous initialization; cache public assets effectively. Add minimum/provisioned capacity only when latency evidence and cost justify it; avoid uncontrolled keep-warm pings.
- **T090 — Serverless Limits.** Maintain a host/version-specific table for duration, memory/CPU, payload, streaming, concurrency, filesystem, regions, and image support. Enforce stricter application bounds and test near-limit behavior. Long-lived streams need a supported runtime, not an assumed unlimited function.

### 20.9. Networking, Protocols & Performance — T091–T103

- **T091 — Latency.** Budget the user journey across DNS/TLS, delivery, rendering, BFF/API, and interaction. Use traces/waterfalls to remove sequential work and unnecessary bytes; report meaningful content and completion timing separately. Do not add stage percentiles to claim an end-to-end percentile.
- **T092 — Throughput.** Measure successful usable pages and completed user actions under realistic concurrent traffic, with slow-client and live-stream tests. Bound prefetch/poll traffic so background activity does not consume the capacity needed for primary interactions.
- **T093 — P99 Latency.** Track tail server/action latency per representative route and release alongside the existing p75 Web Vitals. Collect enough samples and report the observation window; a three-run browser median is not a statistically meaningful p99.
- **T094 — Tail Latency.** Inspect slow dependencies, waterfalls, cache-miss rendering, large responses, and third-party work. Use purposeful streaming for independent content while preserving an honest critical state; a spinner does not make completion faster.
- **T095 — Network Partitions.** Treat unreachable services as unknown/unavailable under the endpoint contract. Preserve the original operation and reconcile after connectivity returns. No silent offline queue of financial mutations or regional write switch; stale reads need explicit permitted freshness.
- **T096 — Clock Skew.** Use server-provided expiry/version information for financial decisions; browser clocks are untrusted. Countdown displays are advisory and must revalidate on action/reconnect. Do not use local timestamps alone to order events or generate uniqueness guarantees.
- **T097 — DNS.** Use configured HTTPS hostnames and a small measured set of connection hints. Avoid hardcoded IPs and excessive subdomains. Test resolution failure and record changes; DNS failover does not instantly replace cached answers or existing connections.
- **T098 — TCP vs UDP.** Use supported browser/platform protocols rather than custom sockets. TCP's reliable transport does not guarantee one business effect; UDP-based QUIC adds its own reliability. Application idempotency remains necessary regardless of transport. [E38], [E39]
- **T099 — HTTP/2 & HTTP/3.** Use managed TLS/ALPN negotiation and enable HTTP/2/HTTP/3 where the host supports and measurements justify them. Test restricted networks and normal protocol negotiation. HTTP/3 uses QUIC; it does not remove application waterfalls, payload cost, or backend latency. [E36], [E37]
- **T100 — gRPC.** Keep JSON/HTTP contracts unless a real use case justifies gRPC-Web and its supported proxy/client mode. Browsers do not directly expose native gRPC transport. Verify authentication, bundle size, streaming support, and error mapping before adding the dependency. [E35]
- **T101 — Webhooks.** Keep provider webhooks at the authoritative backend; the UI reads verified operation status. Never trust a redirect, client event, or query parameter as proof of payment. Admin webhook controls must be authenticated, redacted, and audited.
- **T102 — API Versioning.** Consume documented supported contracts through feature adapters; keep frontend/backend compatibility tests and a deprecation plan for active builds. Do not silently rename fields or switch endpoints after a failed request. Treat changed status/error semantics as potential breaking changes.
- **T103 — Semantic Versioning.** Use MAJOR.MINOR.PATCH for declared public package contracts and document migration impacts. A dependency's minor/patch label is not proof that the application still works; verify peers, types, builds, security, and user journeys. [E33]

### 20.10. DevOps, Build Systems & Production Operations — T104–T111

- **T104 — Infrastructure as Code.** Version domains, routing, CDN rules, headers, deployment settings, budgets, and alarms under a defined owner/tool. Separate application public config from secrets. Review drift and reproduce the intended environment without undocumented dashboard-only steps.
- **T105 — Terraform.** If Terraform owns the hosting infrastructure, pin versions/providers and review the actual plan. Keep sensitive state/plan files out of git/browser artifacts with restricted access. Do not introduce Terraform merely for client components or duplicate an existing resource owner's state.
- **T106 — Helm Charts.** Use Helm only for an adopted Kubernetes deployment. Define validated environment values for the real Next.js container, probes, resources, ingress, and rollout behavior. Never place credentials in committed values or assume a chart rollback restores content/data.
- **T107 — Build Caching.** Key caches by relevant source, lockfile, Node/package-manager/framework/toolchain, architecture, and public build inputs. Separate trusted/untrusted branch caches; never cache secrets. Verify a clean build produces the intended artifact and avoid treating a stale cache hit as test evidence.
- **T108 — Dependency Hell.** Maintain one package manager/lockfile, explicit supported peer ranges, and purposeful shared dependencies. Remove overlapping packages and unused transitive entry points. Avoid forced peer bypasses and unrelated upgrades; measure each addition's client and server cost.
- **T109 — Production Incidents.** Maintain a frontend incident runbook covering bad deploys, broken assets, failed auth/actions, stale caches, and live-stream failures. Preserve safe diagnostic evidence and user inputs; use the agreed incident/status communication channel without exposing customer data.
- **T110 — On-Call.** Name primary/backup owners for the user journeys, edge configuration, and deployments; document escalation to backend and hosting owners. Provide tested runbooks and access. Advertise only the coverage hours the team can actually support. [E20]
- **T111 — Postmortems.** For qualifying incidents, document user impact, timeline, detection gaps, contributing conditions, and recovery. Assign owners/dates to improvements in tests, budgets, UI states, or deployment safeguards; verify completion rather than adding a generic reminder. [E21]

## 21. Enterprise acceptance and operating evidence

These checks extend section 19 and the backend's concurrency/payment tests. Run applicable checks against the production build and the actual ingress/hosting configuration. Record unsupported optional technologies as not applicable with a reason; do not add infrastructure solely to make a test exist.

| Release gate | Required evidence |
| --- | --- |
| Boundary and applicability | T001–T111 ownership/applicability record; no database/broker secrets or authoritative transactions in browser/frontend code. |
| Duplicate and uncertain mutations | Double-click, two-tab, refresh, lost-response, auth-expiry, and reconnect journeys preserve intent/key and recover the one authoritative operation. Use the provider sandbox and backend failure tests for financial effects. |
| Cache/privacy | Two users/tenants, locale variants, logout/back navigation, permission changes, multi-instance misses, purge, and redeploy show no private leakage and meet declared freshness. |
| Ingress and abuse | Direct endpoint access, forged forwarded headers, over-limit bodies, limiter outages, gateway retries, and slow clients produce bounded truthful responses without bypassing backend authorization. |
| Real-time behavior | If enabled, verify auth expiry, reconnect storms, cursor gaps/expiry, duplicate/out-of-order events, slow readers, unmount cleanup, and drain during deploy. Memory and connections stay bounded. |
| Release compatibility | An already-open form and old assets/action identifiers behave safely across the chosen rolling, blue-green, or canary release and rollback. Record what requires reload and how input/operation state survives. |
| Security lifecycle | Test OAuth callback/replay, session and signing-key changes, CSRF/CORS, stored/reflected XSS, SSRF redirects/DNS, secret leakage, and WAF false positives in the applicable paths. |
| Performance and capacity | Retain section 17 budgets; include cold starts, forecast peak, slow-network/device profiles, cache misses, large tenants, dependency delay, bounded prefetch/poll traffic, and cost per useful journey. |
| Packaging and infrastructure | If used, verify the actual Docker image, Kubernetes probes/drain, Helm rendered manifests, Terraform plan/state controls, and clean-versus-cached builds. Managed platform equivalents require recorded capability evidence. |
| Recovery and observability | A failed journey can be correlated safely across layers; alert routing and the incident runbook work. Restore/failover tests recover usable authenticated journeys and uncertain operation status. |

- Required handoff: selected runtime/host/regions; endpoint and live-stream contracts; cache/flag/security policies; dependency and build identity; measured budgets; rollback/recovery evidence; SLI/SLO/error-budget definitions; alert and on-call owners; known blockers.
- Frontend completion includes verifying the owning backend's database, concurrency, messaging, and recovery evidence for the feature. It does not authorize duplicating those systems inside Next.js.

## 22. Official reference index

References support framework/tool behavior. Project-specific restrictions and budgets are deliberate engineering policy. Revisit the relevant official pages whenever dependencies or deployment capabilities change.

- Architecture: [Project structure][S01], [Server and Client Components][S02], [Backend for Frontend][S03], [Deploying][S13].
- Caching: [Caching guide][S04], [Revalidating][S05], [Cache Components configuration][S06], [Runtime cache behavior][S07].
- Routing and data: [Linking and navigating][S08], [Fetching data][S09], [Route Handlers][S37], [Cache Components migration][S34].
- Security and errors: [Data security][S10], [Authentication][S11], [Error handling][S12], [CSP][S14].
- Media: [Image API][S15], [Image optimization][S16], [Sharp][S28], [SVGO][S29].
- Browser delivery: [Lazy loading][S17], [Font optimization][S18], [Script API][S36], [Optimizing LCP][S35].
- Quality and naming enforcement: [ESLint max-lines][S20], [Next.js ESLint][S21], [TypeScript strict mode][S22], [React effects][S24].
- Measurement: [Core Web Vitals][S19], [Bundle analysis][S23], [Lighthouse][S30].
- Public interface: [WCAG 2.2][S25], [Metadata][S31], [Redis atomic counters][S26], [HTTP 429][S27].
- Build and test: [Next.js CLI][S32], [Playwright integration][S33].


### Enterprise reference additions — checked 6 November 2026

These primary references support the added controls. Product choices, ownership rules, budgets, and release gates are project policy. Provider documentation is an implementation example, not a mandate to use that provider; verify the deployed version and account limits. Existing baseline references remain below.

- [Next.js self-hosting, replicas, streaming and version skew][E01].
- [Docker build best practices][E02].
- [Kubernetes Deployments][E03].
- [Kubernetes startup, liveness and readiness probes][E05].
- [AWS timeouts, retries, backoff and jitter][E09].
- [WHATWG server-sent events and resume IDs][E11].
- [Mozilla WebSocket API and backpressure limitations][E12].
- [OpenFeature flag evaluation contract][E18].
- [Google SRE: on-call operation][E20].
- [Google SRE: blameless postmortems][E21].
- [RFC 9700: OAuth security best current practice][E22].
- [Semantic Versioning 2.0.0][E33].
- [gRPC-Web platform][E35].
- [RFC 9113: HTTP/2][E36].
- [RFC 9114: HTTP/3][E37].
- [RFC 9293: TCP][E38].
- [RFC 768: UDP][E39].
- [RFC 9111: HTTP caching][E40].

[S01]: https://nextjs.org/docs/app/getting-started/project-structure "Next.js project structure"
[S02]: https://nextjs.org/docs/app/getting-started/server-and-client-components "Server and Client Components"
[S03]: https://nextjs.org/docs/app/guides/backend-for-frontend "Backend for Frontend"
[S04]: https://nextjs.org/docs/app/getting-started/caching "Caching"
[S05]: https://nextjs.org/docs/app/getting-started/revalidating "Revalidating"
[S06]: https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents "Cache Components configuration"
[S07]: https://nextjs.org/docs/app/api-reference/directives/use-cache "use cache and serverless runtime caching"
[S08]: https://nextjs.org/docs/app/getting-started/linking-and-navigating "Linking and navigating"
[S09]: https://nextjs.org/docs/app/getting-started/fetching-data "Fetching data"
[S10]: https://nextjs.org/docs/app/guides/data-security "Data security"
[S11]: https://nextjs.org/docs/app/guides/authentication "Authentication"
[S12]: https://nextjs.org/docs/app/getting-started/error-handling "Error handling"
[S13]: https://nextjs.org/docs/app/getting-started/deploying "Deployment capabilities"
[S14]: https://nextjs.org/docs/app/guides/content-security-policy "Content Security Policy"
[S15]: https://nextjs.org/docs/app/api-reference/components/image "Image API and optimization configuration"
[S16]: https://nextjs.org/docs/app/getting-started/images "Image optimization"
[S17]: https://nextjs.org/docs/app/guides/lazy-loading "Lazy loading"
[S18]: https://nextjs.org/docs/app/getting-started/fonts "Font optimization"
[S19]: https://web.dev/articles/vitals "Core Web Vitals"
[S20]: https://eslint.org/docs/latest/rules/max-lines "ESLint max-lines"
[S21]: https://nextjs.org/docs/app/api-reference/config/eslint "Next.js ESLint configuration"
[S22]: https://www.typescriptlang.org/tsconfig/strict.html "TypeScript strict mode"
[S23]: https://nextjs.org/docs/app/guides/package-bundling "Bundle analysis"
[S24]: https://react.dev/learn/you-might-not-need-an-effect "React effects and derived state"
[S25]: https://www.w3.org/TR/WCAG22/ "WCAG 2.2"
[S26]: https://redis.io/docs/latest/commands/incr/ "Redis counters and rate-limit atomicity"
[S27]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429 "HTTP 429 and Retry-After"
[S28]: https://sharp.pixelplumbing.com/ "Sharp image processing"
[S29]: https://svgo.dev/docs/introduction/ "SVGO"
[S30]: https://developer.chrome.com/docs/lighthouse/overview/ "Lighthouse"
[S31]: https://nextjs.org/docs/app/getting-started/metadata-and-og-images "Metadata and OG images"
[S32]: https://nextjs.org/docs/app/api-reference/cli/next "Next.js CLI"
[S33]: https://nextjs.org/docs/app/guides/testing/playwright "Next.js Playwright testing"
[S34]: https://nextjs.org/docs/app/guides/migrating-to-cache-components "Migrating to Cache Components"
[S35]: https://web.dev/articles/optimize-lcp "Optimizing Largest Contentful Paint"
[S36]: https://nextjs.org/docs/app/api-reference/components/script "Next.js Script API"
[S37]: https://nextjs.org/docs/app/api-reference/file-conventions/route "Route Handler API"

[E01]: https://nextjs.org/docs/app/guides/self-hosting "Next.js self-hosting, replicas, streaming and version skew"
[E02]: https://docs.docker.com/build/building/best-practices/ "Docker build best practices"
[E03]: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ "Kubernetes Deployments"
[E05]: https://kubernetes.io/docs/concepts/workloads/pods/probes/ "Kubernetes startup, liveness and readiness probes"
[E09]: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ "AWS timeouts, retries, backoff and jitter"
[E11]: https://html.spec.whatwg.org/multipage/server-sent-events.html "WHATWG server-sent events and resume IDs"
[E12]: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket "Mozilla WebSocket API and backpressure limitations"
[E18]: https://openfeature.dev/specification/sections/flag-evaluation/ "OpenFeature flag evaluation contract"
[E20]: https://sre.google/sre-book/being-on-call/ "Google SRE: on-call operation"
[E21]: https://sre.google/sre-book/postmortem-culture/ "Google SRE: blameless postmortems"
[E22]: https://www.rfc-editor.org/rfc/rfc9700.html "RFC 9700: OAuth security best current practice"
[E33]: https://semver.org/ "Semantic Versioning 2.0.0"
[E35]: https://github.com/grpc/grpc-web "gRPC-Web platform"
[E36]: https://www.rfc-editor.org/rfc/rfc9113.html "RFC 9113: HTTP/2"
[E37]: https://www.rfc-editor.org/rfc/rfc9114.html "RFC 9114: HTTP/3"
[E38]: https://www.rfc-editor.org/rfc/rfc9293.html "RFC 9293: TCP"
[E39]: https://www.rfc-editor.org/rfc/rfc768.html "RFC 768: UDP"
[E40]: https://www.rfc-editor.org/rfc/rfc9111.html "RFC 9111: HTTP caching"
