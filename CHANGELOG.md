# Change Log

All notable changes to this project will be documented in this file. This project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

## [2.3.1-r0] - 2026-12-16

### Changed
- Synced with stalwartlabs/webui 2.3.1 (82f2907).

### Fixed
- Saving a form now includes the latest text even when the edited field still has focus, including on touch devices.
- The branding preview now shows the same “Sign in” title as the sign-in page.

## [2.3.0-r1] - 2026-12-14

### Fixed
- Offer optional WebP optimization for oversized avatar uploads, asking first before reducing dimensions and/or quality to fit the 48 KiB limit.

## [2.3.0-r0] - 2026-12-14

### Added
- Merged upstream WebUI 2.3.0: booking profiles, schedules, booking pages and agenda; meeting polls; video provider settings; and warnings for SVG logos containing text.

### Changed
- Merged `stalwartlabs/webui` v2.3.0, including the new extension APIs for forms and lists and timezone-aware date handling.

### Fixed
- Load the theme initialization script as an external script so Content Security Policy no longer blocks it.

## [2.2.0-r0] - 2026-12-07

### Added
- Merged upstream WebUI 2.2.0: branding (Settings > Branding, tenant and domain forms, live preview of the sign-in page and system email), image fields with upload or URL and validation, and brand-aware logo, page title, favicon and colour scheme.

### Changed
- Merged `stalwartlabs/webui` v2.2.0; revalidated schema deviations. Searchable selects rank word-prefix matches first, nested-field server errors name the field, and embedded sections show their titles.

## [2.1.3-r0] - 2026-12-03

### Changed
- Merged upstream WebUI 2.1.3.

### Fixed
- Turn off browser auto-translation to avoid a crash when Chrome, Edge or Safari rewrites the page.
- Enable Save as soon as a field is edited, and keep the Delete, Cancel and Save buttons in place when the unsaved-changes label appears.

## [2.1.2-r0] - 2026-11-29

### Changed
- Merged upstream WebUI 2.1.2.

### Fixed
- Reuse existing OpenID Connect single sign-on sessions.
- Allow deleting non-empty mailboxes, calendars and address books with a warning about their contents.
- Show zero for empty dashboard counter intervals and correct series colors.
- Keep mail rule alternatives and exceptions in place when editing.

## [2.1.1-r0] - 2026-11-24

### Added
- Mail Rules editor: rules that apply only while the vacation response is in effect, stop-only rules, and replies sent to every message.

### Changed
- Merged upstream `stalwartlabs/webui` v2.1.1; no schema deviation is affected. The form hook's new `untitled` field override and `showCreatedValues` option are ported into `formModel.ts` as well as `useDynamicForm.ts`.
- Mail Rules editor follows the new rule format: conditions that must all match, alternatives of which at least one must match, and exceptions, each explained in plain words.
- Rule page with a summary of what the rule does, a Conditions step and an Actions step. Each action appears at most once, as a card added from grouped buttons.
- Trash and Junk are ordinary move and copy targets, and read, flagged and not spam are shown by name instead of as keywords.
- The rule summary is fully translatable: whole-sentence templates, plural forms and lists joined for the user's locale.

## [2.1.0-r1] - 2026-11-18

### Changed
- Merged the rewritten upstream `stalwartlabs/webui` v2.1.0 commit (upstream force-pushed `3efefaa` to `1a595c2` after 2.1.0-r0 was cut). The Mail Rule builder is renamed `RuleBuilder` and no longer goes through the widget registry, and read-only views accept per-field renderers. The fork's "Hide empty fields" toggle on read-only views is kept.

## [2.1.0-r0] - 2026-11-18

### Added
- Merged `stalwartlabs/webui` 2.1.0: Mail Rules editor, Blocked senders and Safe senders pages (Account > Filters & Auto-Replies), Vacation Response page, weekly schedule editor, searchable time zone picker, local time and date fields, and pasting several values at once into list fields. These pages are schema-driven and only appear on a server whose schema defines `x:MailRule`, `x:BlockedSender`, `x:SafeSender` and `x:WorkingHoursSlot`.
- New production dependency from upstream: `@dnd-kit/core`, `@dnd-kit/sortable` and `@dnd-kit/utilities` (drag and drop reordering of mail rules).

### Changed
- Merged `stalwartlabs/webui` 2.1.0: account pages follow the account selected in the top bar, map entries use the value format declared by their key, forms validate required fields and minimum item counts inside nested lists, and switching an object variant no longer fails with "name: required". Mobile select menus, popovers and object pickers were also fixed.
- Page routing now goes through upstream's `PAGES` registry (`src/extensions/pages.ts`). The fork-only Overview and Getting Started pages are registered there; the Sieve editor is plugged into upstream's new `SieveWidget`.
- `src/components/forms/formModel.ts` (fork refactor of `useDynamicForm`) carries the upstream `createValues`, `accountId` and `fieldOverrides` changes.
- `AccountInfo.hasManagement` is now part of the auth store test fixtures.

## [2.0.6-r3] - 2026-11-15

### Added
- The TLS certificates list (`Settings › TLS › Certificates`) now has a **Status** column: each certificate shows Valid (green check), Expiring soon (amber warning) or Expired (red cross), computed from the real `notValidAfter` property with the same rules as the Overview card (missing/past date = expired, within 30 days = expiring soon). The column is client-sorted by expiry date, so expired certificates come first. The rules are shared between the list and the Overview in `src/lib/certificateValidity.ts`; tracked as `certificate-validity-status-column` in `SCHEMA_DEVIATIONS.md`. Covered by `src/lib/certificateValidity.test.ts`; 379 unit tests, typecheck and lint pass.

## [2.0.6-r2] - 2026-11-15

### Fixed
- Getting Started no longer shows "Configure a domain" forever when domains are already configured: the checklist queried `x:Domain/get` with the property `isEnabled`, but the wire property on `x:Domain` is `enable` (confirmed against a live server and the `/api/schema` column/form field), so `/get` silently dropped it and the check always failed. The same wrong property name also prevented the `clientSortable` tag from applying to the Enabled column on the Domains list (`src/lib/domainColumns.ts`). Covered by the updated `src/features/onboarding/checklist.test.ts`; 369 unit tests, typecheck and lint pass.

## [2.0.6-r1] - 2026-11-15

### Security
- Sign-in now checks what the identity provider answers before using it (`src/services/auth/validation.ts`). The `authorization_endpoint`, `token_endpoint` and `end_session_endpoint` from `/api/discover/<user>` must be `http:` or `https:` URLs (relative paths such as `/login` are still accepted), which rules out `javascript:` and `data:` URLs that would run in the page when the browser navigates to them, and an HTTPS page is never sent to a plain-HTTP endpoint (a WebUI served over HTTP on a private network keeps working). An unusable `end_session_endpoint` is dropped instead of blocking sign-in. The token answers from the code exchange and from the refresh are checked as well (a non-empty `access_token` string, well-typed optional fields) instead of being cast, and a body that is not JSON now gives a clear message rather than a parse error. Covered by 38 new unit tests and the new `e2e/signin.e2e.ts`, which also checks that the identity provider's own query (`?organization=`) is kept.
- Production builds now embed a Content-Security-Policy (`<meta http-equiv>` injected by `vite.config.ts` from `src/lib/contentSecurityPolicy.ts`). Since the OAuth tokens live in `sessionStorage`, `script-src 'self'` stops injected inline scripts, `eval` and remote scripts from running. `connect-src` allows `https:` because the identity provider's token endpoint is only known at runtime. The dev server is unaffected. New e2e target `E2E_TARGET=build` runs the Playwright tests against `dist/` (CI runs it after the build) and checks that the pages load without a policy violation and that an injected inline script is refused. See `docs/SECURITY_OPERATIONS.md` for the `frame-ancestors` header to add on the server side.

### Changed
- Tests: the sign-in, session and live-stream code had no unit tests, only the end-to-end sign-in screen checks. New suites cover `src/services/api.ts` (bearer token, error mapping, refresh after a 401 including the shared refresh, rotated refresh tokens, a refresh that finishes after a newer sign-in, network failures that must not end the session, early refresh), `src/services/auth/oauth.ts` (PKCE against the RFC 7636 test vector, scope and resource selection, the redirect URL with the provider's own query, what the callback needs, code exchange, end-session URL) and `src/services/sse.ts` (retry state machine, backoff, stable-connection reset, token failures, timeout, stop during connect). Each was checked by breaking the matching production code and confirming a test fails. 302 → 369 unit tests.
- Refactor: removed two pieces of duplicated code. The "is this the sign-in or OAuth callback route" check, copied in `oauth.ts` and `OAuthCallback.tsx`, now lives in `src/lib/authPaths.ts` (`isAuthPath`, `stripBasePath`), and the two base64url encoders (`oauth.ts` for the PKCE challenge, `sievepad.ts` for share links) are one `src/lib/base64Url.ts`. Behaviour is unchanged. Added unit tests for both helpers and for `sievepadLink`, which had none, and replaced a stale `eslint-disable` comment in `main.tsx` (the project lints with Oxlint) by a comment inside the empty `catch`.
- Reliability: network requests now have a deadline instead of waiting forever on a stalled connection. A new `src/services/http.ts` (`fetchWithTimeout`) combines the caller's cancellation signal with `AbortSignal.timeout`: 120 s for API/JMAP calls and 30 s for OAuth discovery, token exchange and token refresh. A deadline hit becomes a retryable `NetworkError` (queries retry, mutations still do not) rather than a "request cancelled" message, and cancellations requested by the caller are still passed through untouched. Covered by 7 new unit tests.
- Performance: the Changelog page is now loaded on demand (`src/pages/AdminPanel.tsx`). It was imported statically, so every signed-in user downloaded `react-markdown` and the raw `CHANGELOG.md` (which grows with each release) as part of the `AdminPanel` chunk. That chunk drops from 368 kB to 217 kB raw (119 kB → 73 kB gzip); the page itself is a separate 34 kB chunk. New e2e test `e2e/changelog.e2e.ts` covers the lazy route.
- Performance: removed the manual `icons` chunk group from `vite.config.ts`. It matched every `lucide-react` module outside `dynamic*`, including the ~1500 per-icon modules that `lucide-react/dynamic.js` loads on demand, so they were merged into one 753 kB (197 kB gzip) chunk that the entry preloaded on every page. Without the group each icon is its own lazy chunk and only the icons imported statically stay in the entry graph. JavaScript fetched at startup: 1558 kB → 556 kB raw, 394 kB → 182 kB gzip (measured on the `modulepreload` list of `dist/index.html`). Typecheck, lint, 231 unit tests and the 12 e2e tests pass against both the dev server and the production build.

## [2.0.6-r0] - 2026-11-14

### Changed
- i18n: removed 19 dead keys from `src/i18n/en.json` (never referenced anywhere in the code), added 4 keys that were called with a text fallback but missing from the file (`list.columns`, `list.customizeColumns`, `list.pageSize`, `webApplications.resourceUrl`), and added `src/i18n/i18nKeys.test.ts` as a guard: every key called in the code must exist in `en.json` and no defined key may be dead. 564 keys remain, 0 dead.

- Tooling: `.prettierrc` now sets `"endOfLine": "auto"` so `npm run format:check` works on the repo's CRLF files (243 false warnings before, 0 now), the 35 genuinely unformatted fork files were formatted with `prettier --write` (`src/types/schema.ts` untouched and still byte-identical to upstream), and CI (`.github/workflows/ci.yml`) now runs `npm run format:check` after lint.

- Refactor: extracted the pure logic out of `useDynamicForm` (338 lines) into a new testable module `src/components/forms/formModel.ts` — `initialState`/`createDefaults`/`initialCreateVariant`/`loadedVariant`, `resolveFormParts` (fields + parent/variant forms + sections), `computeLoadState` (loading/loadError/loadFailed), `computeRecordLabel`, and `extractCreatedExtras`. The hook keeps only React orchestration (reducer, mutations, navigation, toasts). Covered by 16 new tests in `formModel.test.ts`; 229 unit tests + 12 e2e pass, build clean.

- Tests: new unit suites for the fork's dashboard and onboarding logic — `src/features/dashboard/helpers.test.ts` (period windows, sample selection/reduction, bucketing, deltas, sentiment, node options, dashboard items, metric-id collection, headline ratio, rankings), `src/features/dashboard/liveMetrics.test.ts` (`isMetric` / `parseMetricBatch`) and `src/features/onboarding/checklist.test.ts` (`isOnboardingComplete` with a mocked JMAP client). New e2e `e2e/overview.e2e.ts` covers the Overview page (cards with totals, permission-filtered cards). Suite: 213 unit tests + 12 e2e, all passing.

- Performance: `lucide-react/dynamic.js` (every icon, ~900 kB chunk) is no longer bundled into the initial load. `SchemaIcon` now loads it on demand via `src/lib/lucideDynamic.ts` (cached dynamic `import()`), `resolveLucideIconName` takes the supported-name list as a parameter (pure, unit-tested), and the `icons` chunk group in `vite.config.ts` excludes `dynamic*` so it stays a separate lazy chunk fetched only on the Overview page. Initial bundle: 921 kB → 735 kB eager, the rest lazy.

- Dependencies updated: `@playwright/test` 1.65.1, `@rolldown/plugin-babel` 0.3.1, `@tanstack/react-query`(+devtools) 5.107.1, `@vitejs/plugin-react` 6.3.0, `lucide-react` 1.73.0, `oxlint` 1.93.0, `prettier` 3.10.1, `vite` 8.3.8, and `i18next` 27.1.1 + `react-i18next` 18.0.1 (peer deps satisfied by React 19 / TS 7). `bun.lock` regenerated to match. `@babel/core` stays on 7.x until `babel-plugin-react-compiler` supports Babel 8. `npm audit` and `bun audit` report 0 vulnerabilities.

- New versioning scheme: the fork now releases as `X.Y.Z-rN` (lowercase `r`, like [anonaddy/docker](https://github.com/anonaddy/docker/releases)) — the upstream WebUI version plus a fork revision counter. `2.0.6-r0` is this line: official 2.0.6 plus the fork's standing additions; later fork features on the same base become `2.0.6-r1`, `2.0.6-r2`, etc. Tags are `vX.Y.Z-rN` and no longer collide with upstream tags. See `.agents/rules/releases.md`.

### Fixed
- Merged `stalwartlabs/webui` 2.0.6: OIDC sign-in keeps a query already present in the provider's `authorization_endpoint` (for example Casdoor's `?organization=`) and appends its own parameters with `&` (`src/services/auth/oauth.ts`).
- Merged `stalwartlabs/webui` 2.0.6: clicking or hovering a list row in Safari now targets that row instead of the last row of the table; the stretched-link overlay was replaced by a row click handler (`src/components/lists/ListTable.tsx`). Fork deviations (mailbox tree `depths`, custom `empty` states, `list-table` density class, `item` passed to `ListCell`) are preserved.

## [2.0.5] - 2026-11-06

### Changed
- The fork now uses the same version number as the official WebUI it is based on, so 2.0.5 here is the official 2.0.5 plus the fork's additions. It runs on Stalwart 1.0.0 or later (`stalwart.minServerVersion`) and was tested against Stalwart 1.0.3.
- The README describes the new design with fresh screenshots, the new Account section and the Settings pages, and the toolchain changes.
- Dependencies were updated to their latest releases, including Vitest 5, happy-dom 21, `@rolldown/plugin-babel` 0.3, React 19.3.1, Vite 8.3.6, Tailwind CSS 4.3.5 and TanStack Query 5.107. `bun.lock` was regenerated, so `bun outdated` and `bun audit` report only `@babel/core`, which stays on 7.x for now, and no vulnerability.
- The TypeScript compiler is now TypeScript 7 (native), and linting moved from ESLint and typescript-eslint to Oxlint, which blocked the upgrade because typescript-eslint cannot use TypeScript 7. Lint runs in about half a second instead of nine, and type checking in about 1.4 seconds instead of 7. `@babel/core` stays on 7.x until `babel-plugin-react-compiler` supports Babel 8. See `docs/UPSTREAM_SYNC.md`.
- CI and release builds run on Node 24 (LTS) with the latest GitHub Actions, still pinned by commit: checkout 7, setup-node 7, upload-artifact 7 and download-artifact 8.
- Fork list features were re-implemented on the new list architecture: Role, Usage/Quota, alias and permission count columns, report summaries and Problems only, client-side sorting, mailbox tree, Log Entries filters, presets and auto-refresh, CSV export, column preferences, page sizes, bulk quota change, list density, empty states, the Active WebUI card and the queue backlog notice.
- The Sieve code editor, backend logos in type pickers, the sidebar accordion, Getting Started and Overview icons and the signed-in username in the top bar are back.
- Appearance defaults are now dark mode, the default color theme, rounded corners and comfortable density.
- Merged `stalwartlabs/webui` through 2.0.5: new design and navigation, schema-defined dashboards, TanStack Query data layer, split list and form components, passkey registration, locale-aware dates and numbers, CIMD and RFC 8707 OAuth support. Upstream notes: 2.0.0 CIMD; 2.0.1 create-only objects (Actions) shown; 2.0.2 tenant-scoped object pickers; 2.0.3 OAuth `resource` parameter and logout keeps tokens; 2.0.4 new design and `oauth-scopes` meta tag; 2.0.5 passkeys and locale formatting.

### Security
- Update the development dependency `happy-dom` to 21.0.4 and the transitive dependency `zod` to 4.6.7 ([GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)), and drop ESLint with its vulnerable transitive packages. `npm audit` reports no vulnerabilities.

## [1.3.2] - 2026-10-07

### Fixed
- Previous navigation restores the immediately preceding page, and log auto-refresh pauses on later pages and resumes on returning to the first page. Thank you [@gaston-senac](https://github.com/gaston-senac) for reporting these bugs and contributing [PR #1](https://github.com/LinkPhoenix/stalwart-webui-fork/pull/1).
- List refreshes and actions on selected rows preserve the current page instead of shifting rows or resetting client-filtered lists to page one.
- JMAP results retain query order even when the server returns objects in a different order, including batched retrieval used by client-filtered lists and CSV exports.
- Failed pagination requests preserve the displayed page and its history. History resets when filters, sort order, page size, view, or account changes.
- Refreshes recover by page position when an action removes the page's cursor. Deleting the last page's remaining rows reveals the new last page, and actions on all matching rows clear cached page history.
- Pagination clears selections from the previous page, and action completion waits for the list reload.

### Security
- Update the transitive development dependency `source-map-js` to 1.2.2 to address [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q).

## [1.3.1] - 2026-09-27

### Added
- Listener lists show whether TLS is enabled, including non-implicit TLS listeners.
- DNS provider lists show each provider's description alongside its type and timing settings.
- Directory lists show the directory description alongside its authentication type.
- Webhook lists show whether each tracer is enabled and its event filter.
- List page-size preferences are remembered between visits.
- Detail pages expose fields that are unset in the server response.
- Related objects link to their detail page when the target can be resolved unambiguously.
- Dashboard metrics show when their data was last refreshed.
- Overview counts explain when the server does not provide a count.

### Changed
- Column reordering follows the visible order, and the first visible column stays pinned after customizations.
- List row and primary-cell interactions use consistent navigation targets.

### Fixed
- Admin lists clear account-scoped rows and ignore stale responses when the active account changes.
- Admin list preferences recover safely when saved column settings are malformed.
- Sidebar navigation selects only the most specific matching route.
- Description help controls are keyboard accessible.
- Standard mobile web app metadata is present.

## [1.3.0] - 2026-09-27

### Added
- Sticky table headers and key columns for long lists.
- Schema-driven column visibility and ordering preferences, saved per list.
- Removable active-filter chips with a visible active-filter count.
- Responsive card layout for lists on narrow screens.
- Adjustable page sizes (25, 50, or 100 rows).
- Sievepad integration for debugging Sieve scripts directly from their forms.

### Changed
- Long text columns wrap within a bounded width and expose their full value on hover.
- Merged `stalwartlabs/webui` through `dc462b1` (`v1.0.11`), including upstream `v1.0.10` fixes.

## [1.2.3] - 2026-08-25

### Changed
- Merged `stalwartlabs/webui` through `af11f51` (`v1.0.9`): OAuth client IDs can now be configured by the server, and the UI restores the last visited page per section.

## [1.2.2] - 2026-08-12

### Fixed
- Backend / DNS brand icons in production: paths are resolved against the document `<base href>` (e.g. `/admin/`) instead of absolute `/icons/...`, which ignored Stalwart’s mount prefix and 404’d.
- Store-type / backend selects: S3 uses the AWS mark; FileSystem, Default, Sharded, ElasticSearch, Meilisearch, LDAP, SQL, OIDC, and DNS providers without a local brand asset show Lucide stand-ins instead of a blank icon slot.
- List/detail Size columns whose schema still marks byte fields as plain integers (e.g. queued messages) now use the shared dynamic size formatter (B/KB/MB/GB/TB) instead of a unitless number such as `1,254` (`byte-size-number-format`).

### Changed
- README: document human byte sizes, production-safe backend icons, and related fork polish.

## [1.2.1] - 2026-08-12

### Fixed
- Getting Started no longer flashes in the Management sidebar on completed installs: the nav entry stays hidden until the checklist is confirmed still useful, then appears only when required steps remain.

### Added
- README screenshots for CSV export, quota progress bars, bulk quota change, Sieve Active column / script editor, expand-to-fit textareas, and list empty states.

### Changed
- CHANGELOG `[1.2.0]` completed with features that shipped after `v1.1.4` but were omitted from the original cut notes.

## [1.2.0] - 2026-08-12

### Added
- Expand-to-fit control on long textarea form fields so admins can grow the editor to content without leaving the form.
- Syntax-highlighted, foldable editor for Sieve script fields (form detail views).
- Active column on System and User Sieve script lists (`isActive`), matching the per-account Sieve list behaviour.
- Coloured progress bar for Usage/Quota columns on Accounts and Groups (percent used; unlimited still shows ∞).
- CSV export on admin panel lists (same columns and formatting as the table).
- Bulk “Change quota…” action on Accounts and Groups lists (`bulk-quota-change-action` in SCHEMA_DEVIATIONS.md).
- Getting Started checklist page (domain, DKIM, TLS certificate, admin account) under Management (`onboarding-checklist-nav-entry`).
- Getting Started hides from the sidebar once every required checkable step is done.
- Richer list empty state: icon plus Create CTA when the list has no rows (and Create is allowed).
- Header icons on the Appearance and Changelog pages.
- Overview page (sidebar, under Getting Started when shown): Community-friendly inventory of directory objects, mail readiness, access & apps, and report counts via JMAP totals — distinct from the Enterprise live-metrics Dashboard (`community-overview-nav-entry` in SCHEMA_DEVIATIONS.md).
- Overview attention badges: queue backlog, certificates expired/expiring soon (30 days), and sampled DMARC/TLS/ARF rows with quarantine/reject/failed/incidents.
- Getting Started v2: optional DMARC-reports check, SPF/DMARC docs, and schema-resolved deep links to spam settings / listeners.
- Generic prompted mass-action dialog (`PromptSetPropertyDialog`); bulk quota change is a thin consumer of it.
- Log Entries: named filter presets (localStorage) and optional auto-refresh every 10s (respects refresh cooldown).
- DMARC/TLS/ARF lists: "Problems only" toggle to show reports with quarantine/reject, failed sessions, or incidents (`report-problems-only-filter`).
- Community/OSS home: land on Overview when the Enterprise Dashboard is locked or hidden; Enterprise upsell offers “Open Overview”.
- List text filters show “Exact match only”; empty state distinguishes “no filter matches” (with Reset) from a truly empty list (Create).
- Fetch-all list paths (client filters/sort, mailbox tree, problems-only, CSV export): warn above 2 000 matching rows and refuse above 10 000.
- Dev server restarts automatically when `.env.development.local` changes (e.g. after regenerating a token).
- Command palette: CustomComponent pages (Overview, Getting Started, …) and Appearance/Changelog are searchable; fork pages get keywords (`queue`, `dkim`, `theme`, …).
- Dev: Vite proxies OAuth `/login?...`, `/auth`, and `/logo` to the local Stalwart server so interactive `/login` works without `VITE_ACCESS_TOKEN`.
- Queued messages list: empty and backlog guidance with links to Delivery Trace and Log Entries when those views are accessible.
- List accessibility: column `scope`/`aria-sort`, labeled sort controls, filter label association + focus on open, keyboard-activatable rows, row-actions label, and visible Enterprise field hints.
- Appearance: list density (Comfortable / Compact) persisted with other UI prefs and applied to admin list tables.
- Upstream sync playbook (`docs/UPSTREAM_SYNC.md`) for merging `stalwartlabs/webui` while revalidating `SCHEMA_DEVIATIONS.md`.
- README: Community vs Enterprise matrix; screenshots for Overview, Getting Started, queue backlog, Log Entries, Problems only (TLS), command palette, Changelog, and Appearance list density.

### Changed
- Dependency updates (excluding TypeScript 6.x).
- Object-list combobox cache: invalidate only related types after create/update/destroy instead of wiping every list on each view change.
- Move remaining fork UI strings (empty main content, unknown view/component, empty dashboard) into `en.json`.

## [1.1.4] - 2026-08-04

### Added
- Middle-click / “Open in new tab” on admin navigation: sidebar links, section switcher, TopBar sections/Appearance/Changelog, list Create and row primary cells (plus Ctrl/Cmd-click and middle-click on the whole row), view/query row actions, command palette results, form Back/Cancel, read-only view and trace Back buttons, and dashboard tabs ([webui#7](https://github.com/stalwartlabs/webui/issues/7)).
- Summary columns on inbound/outbound DMARC and TLS report lists, and on ARF reports: Pass/Quarantine/Reject (DMARC), Successful/Failed Sessions (TLS), Incidents + Feedback Type (ARF), derived from the nested `report` property ([webui#13](https://github.com/stalwartlabs/webui/issues/13); tracked as `report-summary-columns` in SCHEMA_DEVIATIONS.md).
- Coloured badges on report summary cells when Quarantine, Reject, or Failed Sessions are greater than zero (amber / red) so problems stand out without opening each row.
- `scripts/dev-seed-reports.ps1` to SMTP-inject Stalwart test-suite sample DMARC/TLS/ARF reports into the local disposable server (JMAP create is forbidden for external reports).
- README screenshots for DMARC, TLS, and ARF report list summary columns.

### Fixed
- Report list Subject column truncates at a max width (full text on hover) so long subjects no longer force horizontal scrolling.
- GitHub Release notes now extract the CHANGELOG section for the tagged version instead of always taking the first heading (`## [Unreleased]`), which left empty release notes.
- The in-app Changelog page no longer shows the `## [Unreleased]` section — only published version headings are visible to users.

## [1.1.3] - 2026-08-01

### Fixed
- Column sort headers now cycle unsorted → ascending → descending → unsorted, so a third click clears the sort and restores the list's default order (previously stuck alternating between ascending and descending).

## [1.1.2] - 2026-08-01

### Added
- Brand-accurate "Stalwart" color theme (red/pink accent from the official site tokens). The previous theme named "Stalwart" was only the neutral black/white look and is now labeled "Default".
- Changelog page in the header user dropdown, rendering this repository's `CHANGELOG.md` so release notes stay in sync with every release.
- Usage/Quota column on the Groups list (same synthetic column as Accounts); unlimited quota renders as ∞ instead of the word "Unlimited".
- Aliases count column on Accounts, Groups, Mailing Lists, and Domains (resolved from each object's real `aliases` property).
- Enabled Permissions and Disabled Permissions count columns on the Roles list.
- Client-side column sorting on Accounts, Groups, Mailing Lists, Roles, and Domains for the most useful columns (Email/Name/Description, Usage/Quota, Aliases, permission counts, Domain Name, Enabled). The backend rejects sort on these properties (`unsupportedSort`), so lists fetch then sort/paginate locally when a sortable header is clicked — same approach as mailbox hierarchy sort.
- `scripts/dev-seed` (`.sh` / `.ps1`) to populate the local test server with sample Users, Groups, Mailing Lists, and Roles after `dev-server-init` (idempotent; documented in DEVELOPMENT.md).

### Changed
- Default color theme is now the new Stalwart theme (previously Ocean since 1.0.9); existing saved preferences are unaffected.
- Client-side sort is driven by a shared `clientSortable` column flag instead of hardcoded view/column maps, so any list can opt in without touching `DynamicList` branching.

### Fixed
- Sidebar: expanding a collapsible group (e.g. Directory) and then navigating to an unrelated top-level link (e.g. Cluster) now collapses that group instead of leaving it open.
- Vite respects the `$PORT` environment variable so preview/dev tooling that assigns a free port can bind the same port Vite actually listens on.

## [1.1.1] - 2026-08-01

### Fixed
- Mobile sidebar no longer snaps shut when switching between Management/Settings/Account — it now stays open so you can pick a page in the new section, and only closes once you actually navigate to one.
- Favicon replaced with upstream's original: this fork's had drifted to a mis-cropped export (visible padding around the logo, lower color depth) despite showing the same logo and color.

### Changed
- The "Active WebUI" card (Settings > Web Applications) now also shows the resource URL the active WebUI was installed from, alongside its description and version.

## [1.1.0] - 2026-07-30

### Fixed
- Mobile admin shell and lists: wide tables no longer expand/clip the page. The shared ScrollArea constrains content width, tables scroll horizontally inside their card, and list Create / pagination actions stay visible in the mobile viewport.
- Form and detail layouts wrap more cleanly on narrow screens (action bars, label/value rows).
- Date/time picker in dark mode: replaced the native time input (invisible clock icon + always-light popup) with themed hour/minute selects and a visible Clock icon; set `color-scheme` on light/dark themes so remaining native date controls follow the UI.
- Empty date/time fields open prefilled with the current date and time so the calendar and hour/minute selects start on a useful default.

### Changed
- Negative account disk-usage values (stale Stalwart quota counters) are shown in red with an info tooltip that explains how to recalculate usage via Tasks (Perform account maintenance operations → Recalculate storage quota usage, or store-wide Reset all user quotas).

## [1.0.9] - 2026-07-30

### Added
- Level and Event filters on the Log Entries list, applied client-side since the backend doesn't support filtering on these properties yet. Event uses a searchable combobox given its ~600 possible values.
- Rate-limited manual Refresh button on the Log Entries list (one click per 5 seconds) ([webui#8](https://github.com/stalwartlabs/webui/issues/8)).
- Role and Usage/Quota columns on the Accounts list, replacing Created At ([webui#12](https://github.com/stalwartlabs/webui/issues/12)).
- Mailbox hierarchy: mailboxes are now indented under their parent instead of shown as a flat list ([webui#16](https://github.com/stalwartlabs/webui/issues/16)).
- Three additional color themes — Rose, Amber, Teal — alongside Stalwart/Ocean/Forest/Violet.
- "Remember last visited page" per section (localStorage), so switching sections returns to where you left off.
- Username and email shown directly in the TopBar user menu trigger.
- "Active WebUI" info card and column in the Web Applications list, showing which web app is currently serving the admin UI.
- Backend/provider icons across the variant selectors (DNS providers, storage/directory backends, Redis/Valkey).

### Changed
- Default color theme is now Ocean with square corners (previously Stalwart with rounded corners); existing saved preferences are unaffected.
- Active account is preserved across page reloads instead of resetting to the primary account, and switching accounts fully remounts the current view (and clears cached display-name/list lookups) so account-scoped data refreshes immediately instead of requiring a tab switch first ([webui#17](https://github.com/stalwartlabs/webui/issues/17); reviewed against upstream's own fix for the same issue in [stalwartlabs/webui@189e270](https://github.com/stalwartlabs/webui/commit/189e270785a6953a99d11c958fd52daa94e1f5c7) and aligned with it).
- WebUI label renamed to "Stalwart WebUI Fork" to distinguish this fork from upstream.
- Appearance settings moved from the sidebar to the header user dropdown.
- Dynamic page titles prefixed with "Stalwart |".
- x:Application list layout aligned with Domains (Description first, Enabled second).
- Updated Vite to 8.2.0, `@vitejs/plugin-react` to 6.0.5, and `lucide-react` to 1.28.0.

### Fixed
- Custom logos no longer flash the default Stalwart logo while loading. Loading is encapsulated in `logoCache` (shared fetch + AbortController + blob URL revoke), keeping `uiStore` free of logo state while still caching across TopBar/Login remounts.
- Icon/label alignment in backend select triggers.
- Web Applications list shows an Enabled column again.
- Appearance Corners preview: only the Rounded choice forces rounded radius on its card and sample; Square stays sharp even when the global theme is square.
- Removed the experimental PWA/service worker: it precached `index.html` with `<base href="/">`, which broke Stalwart's mount-path rewrite (`/admin`, `/account`) and produced a blank UI. Aligns with upstream webui, which does not ship a service worker.
- iOS home-screen Web App support without a service worker: `apple-touch-icon` plus `apple-mobile-web-app-title` set to "Stalwart".

### Known limitations (confirmed backend-side, not fixable from this fork)
- Level/Event filters on Log Entries are client-side only (see Added above) because the backend's JMAP query engine rejects `level`/`event` as filter conditions ([webui#15](https://github.com/stalwartlabs/webui/issues/15)).
- Text filters across the admin API (Spam Rules & Scores, Accounts, Domains, ...) only support exact match, not partial/glob/wildcard search — confirmed systemic across the whole `x:` filter engine, requires a server-side change.

## [1.0.8] - 2026-07-29

### Added
- Appearance settings page (linked at the bottom of the sidebar) with light/dark mode, four selectable color themes (Stalwart, Ocean, Forest, Violet) and a rounded/square corners option that applies globally across all themes.
- Light/dark toggle on the login pages.
- Dynamic document titles per page, mirroring the sidebar navigation labels.
- Square corners toggle for a border-radius-free interface.
- Full-width sidebar hover with a separated footer in square mode.

### Changed
- The light/dark toggle is a single-click button again, in the top bar and on the login pages.
- The logout menu item is marked as destructive.
- Updated react-router-dom to 7.18.2 and migrated the date picker to `@daypicker/react` 10 (the new react-day-picker package name).

### Fixed
- Section URLs without a view (e.g. /admin) redirect to the first accessible page instead of the "Select a view" empty state.

### Removed
- The Web Applications list no longer shows a "Version" column or an "Update" button, because Stalwart does not expose the installed version of each web application and `/latest/` GitHub URLs hide it.

## [1.0.7] - 2026-07-29

### Added
- Ctrl+K / Cmd+K command palette to search pages, form sections and fields across the admin panel, with an ESC hint badge instead of the close cross.
- WebUI version and update action with a confirmation modal in the Web Applications list.
- Calendar date picker with time input replacing native datetime inputs in all schema-driven forms.
- Shared styled ScrollArea used app-wide, including the sidebar and the command palette.
- Development proxy forwarding API and JMAP requests to a local Stalwart server.

### Changed
- Renamed the package to `stalwart-webui-fork` to identify the community fork.
- Sidebar behaves as an animated accordion: expanding a section collapses the others at the same level, with a softer hover.
- Main content is horizontally centered.
- Form fields now use a background color distinct from card surfaces.
- Feature pages and the admin shell are code-split with React.lazy to reduce the initial bundle size.
- Switches show green when enabled and red when disabled.

### Fixed
- Table header background is clipped inside the rounded border, removing the square corner visible behind the radius.
- Sidebar section stays synced with the URL on programmatic navigation and full page loads.

## [1.0.6] - 2026-07-28

### Added
- WebUI version is now displayed when hovering over the logo.

### Changed

### Fixed
- Properly serialize `date` filters when applying them to the list filter.

## [1.0.5] - 2026-06-21

### Added

### Changed

### Fixed
- Redirect to `/login` when there is no refresh token.
- Include required JMAP capabilities in `using`.
- Default scopes omit `offline_access`.

## [1.0.4] - 2026-05-11

### Added

### Changed

### Fixed
- Align `base32` alphabet with the server.

## [1.0.3] - 2026-05-05

### Added

### Changed

### Fixed
- Broken "Delivery History" link on OSS/Community editions.
- Resolve object ids in map keys.

## [1.0.2] - 2026-04-30

### Added
- OIDC:
    - Include `email` and `profile` scopes in OIDC authentication requests.
- TOTP:
    - Add "Copy Secret" button to TOTP setup flow.

### Changed

### Fixed
- Display validation errors returned by the server.

## [1.0.1] - 2026-04-25

### Added
- OIDC:
    - Logout users from IdP when logging out of the app.
    - Include `openid` scope in OIDC authentication requests.

### Changed

### Fixed
- Mobile display issues.
- Editing a secret clears its masked value.
- Array label properties crashes app.

## [1.0.0] - 2026-04-20

### Added
- Initial release.

### Changed

### Fixed

