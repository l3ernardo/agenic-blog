# Development and Validation Foundations

**Status:** Proposed baseline (Task #12)  
**Scope:** Documentation only. No applications initialized, no dependencies installed, no tooling added, no runtime behavior modified.  
**Dependencies:** [Task #9 — Technology stack](../discovery/technology-stack.md), [Task #10 — Project structure](./project-structure.md), [Task #11 — Local development configuration](./local-development-configuration.md).  
**Evidence base:** Repository inspection (`AGENTS.md`, root `README.md`, six app manifests, docs), legacy read-only reference at `C:\Users\bernlt\OneDrive\Desktop\Projetos\blog` (package manifests, entry points, Dockerfiles, k8s manifests), and compatibility sources cited in Section 3.

## 1. Purpose and Scope

This document establishes lightweight development conventions and a practical validation baseline for the React client and five Node.js/Express backend services. It distinguishes:

- **Legacy verified:** observed in the inspected legacy application or approved discovery evidence.
- **Current repository state:** observed in `l3ernardo/agenic-blog` at the time of this task.
- **Expected after initialization:** planned convention/command for future implementation tasks; not currently runnable.
- **Proposed/recommended:** selected or recommended by this document; requires human review where noted.

At the time this document was established for Task #12, all six app directories were placeholders. Task #13 initialized the Posts service, and Task #57 establishes its validation baseline. Current Posts status is recorded in Section 9; the other five components remain uninitialized.

## 2. Repository and Application Conventions

### 2.1 Application architecture

| Component | Directory | Role | Legacy-verified baseline |
|---|---|---|---|
| Client | `client/` | React UI | React 18.3.1, react-dom 18.3.1, react-scripts 5.0.1, axios 1.7.5 (Issue #9) |
| Posts | `posts/` | Post creation/retrieval service | Express 4.19.2, axios 1.7.5, cors 2.8.5, nodemon 3.1.4, port 4000 |
| Comments | `comments/` | Comment creation/moderation-state service | Express 4.19.2, axios 1.7.5, cors 2.8.5, nodemon 3.1.4, port 4001 |
| Query | `query/` | Read-model projection service | Express 4.19.2, axios 1.7.5, cors 2.8.5, nodemon 3.1.4, port 4002 |
| Moderation | `moderation/` | Comment moderation service | Express 4.19.2, axios 1.7.5, nodemon 3.1.4, port 4003 |
| Event Bus | `event-bus/` | Event reception/history/fanout | Express 4.19.2, axios 1.7.5, nodemon 3.1.4, port 4005 |

Architecture boundary: preserve the approved React frontend + five independent Node.js/Express backend services. No service consolidation, no new infrastructure, no unrelated architectural improvements.

### 2.2 Source code conventions

- **Language:** JavaScript, consistent with the verified legacy baseline. Do not introduce TypeScript unless explicitly approved.
- **Layout:** Preserve approved structure from [project-structure.md](./project-structure.md). Backend services use `src/`; client uses `src/` and `public/`.
- **Entry points:** Legacy backends used `index.js` at service root with `main: "index.js"`. The approved scaffold provides `src/`; future initialization should place the runtime entry point under `src/` (e.g., `src/index.js`) unless a specific task-approved decision states otherwise. Any deviation from legacy layout must be documented.
- **Responsibility boundaries:** Each app owns its package manifest, dependencies, scripts, and source. No cross-app runtime imports. Service-to-service communication follows Task #11 environment-variable conventions.
- **Naming:** Use clear, descriptive names; follow existing legacy naming where behavior is reproduced. Avoid unnecessary abstraction.

### 2.3 Dependency conventions

- **Manifests:** Each application maintains its own `package.json`. No root workspace/monorepo tooling is introduced by this task.
- **Runtime vs development:** Runtime dependencies (e.g., `express`, `axios`, `cors`, `react`, `react-dom`) are required to run the app; development dependencies (e.g., `nodemon`, `react-scripts`, testing packages) support development/build/test workflows. Classify new dependencies explicitly.
- **Version baseline:** Use Issue #9 verified manifest declarations as the starting baseline unless a human-approved decision updates them. Do not silently upgrade or add dependencies.
- **Lockfiles:** When dependencies are installed in a future task, generate and commit the corresponding lockfile (`package-lock.json` for npm). Review lockfile diffs for unexpected dependency or version changes. Legacy Dockerfiles did not copy lockfiles before `npm install`; this is a known baseline limitation, not a target practice.
- **Minimalism:** Do not add dependencies solely for parity or convenience without task scope justification and approval.

### 2.4 Configuration conventions

- **Environment variables:** Follow [local-development-configuration.md](./local-development-configuration.md). Backend service URLs use `EVENT_BUS_URL`, `POSTS_SERVICE_URL`, `COMMENTS_SERVICE_URL`, `QUERY_SERVICE_URL`, `MODERATION_SERVICE_URL`. Frontend uses `REACT_APP_POSTS_BASE_URL`, `REACT_APP_QUERY_BASE_URL`, `REACT_APP_COMMENTS_BASE_URL`.
- **No hardcoded environment-specific URLs:** Future implementation should read service connectivity from configuration/env vars where Task #11 defines them; local defaults may be used only as explicit, documented conventions.
- **Secrets:** No secrets, credentials, or tokens committed. `.gitignore` already ignores `.env` and `.env.*` while allowing `.env.example`.
- **Runtime config files:** Do not add `.nvmrc`, `.node-version`, or `engines` fields as part of this task; runtime selection is documented below.

## 3. Selected Node.js/npm Runtime

### 3.1 Selected versions (proposed)

| Component | Selected version | Status | Notes |
|---|---|---|---|
| Node.js | **22.23.5** (LTS, “Jod”) | Proposed — requires human review | Current LTS line with security updates; compatible by react-scripts engine declaration; not pinned in repo config by this task. |
| npm | **10.9.9** | Proposed — requires human review | npm version bundled with Node.js 22.23.5 per official Node.js distribution index. |

**Local machine observation (not adopted as baseline):** Node `v22.12.0` / npm `10.9.0` were observed on the execution machine during this task. This observation was not used as the sole selection criterion; compatibility was evaluated against the verified stack and release sources.

### 3.2 Rationale

- **React Scripts 5.0.1 compatibility:** `react-scripts@5.0.1` declares `engines.node: ">=14.0.0"` in its official package manifest. Node 22.x satisfies this declared engine range.
- **Backend compatibility:** Express 4.19.2, axios 1.7.5, cors 2.8.5, and nodemon 3.1.4 are widely used on modern Node LTS releases; no legacy evidence indicates a Node-version constraint stricter than the React/client toolchain.
- **Support lifecycle:** Node 22 is an LTS line (codename Jod). endoflife.date reports Node 22 EOL 2027-04-30 with extended support; Node.js previous releases lists v22 as LTS. Node 20 is EOL (2026-04-30) and therefore not selected. Node 24 is Active LTS but is a newer major than necessary for this legacy baseline; either 22.x or 24.x may work, but 22.x is a conservative LTS choice with explicit evidence.
- **Concrete pairing:** Selecting the bundled npm for the selected Node release avoids an arbitrary npm pin and keeps the pair reproducible.

### 3.3 Compatibility evidence and sources

| Source | Evidence used | URL |
|---|---|---|
| react-scripts 5.0.1 package manifest (official GitHub tag) | `engines.node >=14.0.0`; React 18 dev dependency; webpack/babel/jest toolchain | https://raw.githubusercontent.com/facebook/create-react-app/v5.0.1/packages/react-scripts/package.json |
| Node.js previous releases | Node 22 listed as LTS (Jod), latest listed v22.23.5 | https://nodejs.org/en/about/previous-releases |
| Node.js v22.23.5 release page | Confirms v22.23.5 is LTS (Jod), security release 2026-11-11 | https://nodejs.org/en/blog/release/v22.23.5 |
| Node.js distribution index | `v22.23.5` includes `npm: 10.9.9`, `lts: Jod`, `security: true` | https://nodejs.org/dist/index.json |
| endoflife.date Node.js API | Node 22 cycle: active LTS line, EOL 2027-04-30, latest 22.23.5, extended support | https://endoflife.date/api/nodejs.json |
| Issue #9 / technology baseline | Legacy dependency versions and unpinned Node/npm baseline | [technology-stack.md](../discovery/technology-stack.md), [issue-9-investigation-results.md](../discovery/issue-9-investigation-results.md) |

### 3.4 Caveats and uncertainties

- **CRA 5 age/risk:** react-scripts 5.0.1 is an older toolchain. Its engine range is broad (`>=14`), but real-world compatibility with newer Node majors can surface transitive dependency or OpenSSL/webpack edge cases. Smoke validation should be performed when the client is initialized.
- **Not runtime-pinned in repo:** This task documents the selection only. No `.nvmrc`, `.node-version`, `engines`, or CI runtime pin is added.
- **Legacy Docker baseline:** Legacy Dockerfiles used unpinned `node:alpine`; this document does not change Docker configuration.
- **Exact npm for other Node 22 patches:** If a different Node 22.x patch is used, use its bundled npm and record the deviation.

## 4. Initial Per-Application Command Matrix (Task #12 baseline)

Status legend: **Legacy verified** = observed in legacy manifest/config; **Expected after initialization** = planned for new repo, not currently runnable; **Unavailable** = cannot execute now due to missing app/tooling; **Executed** = run during this task with recorded result.

| Application | Dependency install | Development | Start | Build | Test | Lint | Format | Status / evidence |
|---|---|---|---|---|---|---|---|---|
| Client | `npm install` | `npm start` (`react-scripts start`) | `npm start` (dev server) | `npm run build` (`react-scripts build`) | `npm test` (`react-scripts test`) | Not configured | Not configured | Legacy verified scripts in `blog/client/package.json`; **Unavailable** in current scaffold (no dependencies/scripts). No commands executed. |
| Posts | `npm install` | `npm run dev` (expected, nodemon) or `npm start` legacy-style | `npm start` (`node src/index.js` expected by Task #13 prompt; legacy used `nodemon index.js`) | Not applicable (no build step in legacy) | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization** for new repo; **Unavailable** now. No commands executed. |
| Comments | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |
| Event Bus | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |
| Moderation | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |
| Query | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |

**Task #12 command execution record:** No application install/start/build/test/lint/format commands were executed because applications were not initialized at that time. Documentation validation commands executed: `git status --short`, `git diff --stat`, file inspection, and web-source retrieval for runtime compatibility evidence.

## 5. Validation Baseline Checklist

Use this checklist for future implementation tasks. Record exact commands, observed results, and checks not performed.

### 5.1 Dependency validation

- [ ] Install dependencies in the target app directory only (`npm install` or approved equivalent).
- [ ] Confirm lockfile created/updated and committed when intended (`package-lock.json`).
- [ ] Review dependency diff for unexpected packages or major version changes.
- [ ] Confirm no secrets or machine-specific paths added.

### 5.2 Application validation

- [ ] Start the application using its documented command.
- [ ] Confirm expected listening port (Client 3000, Posts 4000, Comments 4001, Query 4002, Moderation 4003, Event Bus 4005) per Task #11.
- [ ] Run build validation where applicable (Client: `npm run build` after initialization).
- [ ] Stop processes cleanly after smoke checks.

### 5.3 Automated validation

- [ ] Run unit tests where they exist; record pass/fail and scope.
- [ ] Run integration tests where they exist; record environment prerequisites.
- [ ] Run lint/format checks once tooling exists and is approved.
- [ ] Do not claim coverage or passing status without executed evidence.

### 5.4 Service/integration validation

- [ ] Validate independent service startup before multi-service integration.
- [ ] Perform HTTP smoke checks against listening processes; record status code/body.
- [ ] For multi-service changes, validate affected event flow and startup order assumptions.
- [ ] Distinguish process reachability from functional correctness.

### 5.5 Evidence requirements

- [ ] Record exact commands executed and working directory.
- [ ] Record observed results (exit code, key output, port/status).
- [ ] Record checks not performed and why.
- [ ] Record deviations, assumptions, and unresolved questions.

**Important:** Successful startup or build does not establish functional correctness. Smoke checks prove process startup/reachability only unless broader behavior is explicitly tested.

## 6. Tooling and Validation Gaps at the Initial Baseline (Task #12)

The following gaps describe the repository state when Task #12 was completed. See Section 9 for the current Posts validation baseline.

| Gap | Current state (verified) | Impact |
|---|---|---|
| Applications not initialized | All six app manifests are placeholders; `src/` contains `.gitkeep` only. | No install/start/build/test commands runnable. |
| Dependencies not installed | No `node_modules/`, no lockfiles in app dirs. | Runtime and tooling unavailable. |
| Backend automated tests not established | Legacy backend manifests had no test scripts; current repo has none. | No automated backend regression evidence. |
| Client tests not established | Legacy client had `react-scripts test` script but no test files in `src/`; current repo has no client source/tests. | No automated client test evidence. |
| Linting/formatting not established | No ESLint/Prettier config in current repo; legacy client had eslintConfig in package.json only. | Style/quality checks not automated. |
| CI validation not established | No `.github/workflows` or CI config observed for build/test/lint. | No automated PR/push validation. |
| Runtime pinning not implemented | No `.nvmrc`, `.node-version`, or `engines` fields; Node/npm selection documented only. | Environment drift risk; mitigated by documented selection. |
| Runtime version not repo-enforced | Selected Node/npm documented in this file only. | Developers/CI must follow doc manually until a pinning decision is approved. |

## 7. Assumptions and Unresolved Questions

| Item | Type | Detail | Recommended next step |
|---|---|---|---|
| Node 22.23.5 / npm 10.9.9 selection | Proposed decision | Compatible by evidence, but not human-approved; CRA5 is old and may have edge cases on newer Node. | Human review/approval before pinning or broad adoption. |
| `start` vs `dev` scripts for backends | Implemented for Posts; future apps TBD | Posts uses `start: node src/index.js` and `dev: nodemon src/index.js`, as recorded by Task #13. | Reuse these script names when other services are initialized, unless a task-approved decision differs. |
| Entry-point path | Implemented for Posts; future apps TBD | Posts uses `src/index.js`; the other app directories remain uninitialized. | Reuse this path when other services are initialized, unless a task-approved decision differs. |
| Lockfile policy | Posts has a committed lockfile; project-wide convention unresolved | Task #13 committed a `package-lock.json` for Posts. | Confirm whether other apps should commit npm lockfiles when they are initialized. |
| CRA5 on Node 22 | Risk | Engine allows >=14; runtime issues possible with old transitive tooling. | Smoke-test client on selected Node when client is initialized. |
| Lint/format/CI tooling | Posts baseline implemented by Task #57; Story #58 adds GitHub Actions CI for Posts only. The other five applications remain uncovered. | Posts uses Node's built-in test runner, ESLint, and Prettier; see Section 9. CI coverage is limited to the commands that currently exist. | Add equivalent checks and CI coverage only as each application is initialized and its validation commands exist. |

## 8. Validation Performed (Task #12)

| Check | Result | Notes |
|---|---|---|
| Repository/doc inspection | Completed | Inspected AGENTS, README, app manifests, Issue #9/#10/#11 docs, implementation docs, legacy manifests/entry points. |
| Legacy command/config inspection | Completed | Confirmed legacy scripts: client CRA scripts + eslintConfig; backends `nodemon index.js`; no backend test/lint scripts. |
| Runtime compatibility research | Completed | Retrieved official react-scripts 5.0.1 package.json, Node releases, Node 22.23.5 release, Node dist index, endoflife.date API. |
| Git diff/status inspection | Completed | Only intended documentation files changed; no app manifests/source/deps/tooling modified. |
| npm install/start/build/test | Not executed | Applications uninitialized; execution would be invalid/misleading. |
| Lint/format/CI runs | Not executed | No tooling established. |

## 9. Task #57 Posts Validation Baseline

This is the current validation baseline for the Posts service only. The other five application components have no implementation or validation tooling yet.

| Area | Current baseline |
|---|---|
| Observed local runtime | Node.js `v22.12.0`, npm `10.9.0` on the Story #57 implementation machine. These are observations only; no application runtime pin was added. |
| CI runtime | GitHub Actions uses Node.js `22.x` through `actions/setup-node@v7`; the latest compatible Node 22 patch is selected when the workflow runs. npm is the version bundled with that Node release. |
| Test runner | Node.js built-in `node:test` and `node:assert/strict`; no test dependency added. |
| Test scope | Parser unit tests plus process-level tests of the existing Posts listener: default port `4000`, a valid custom port, invalid `PORT`, and out-of-range `PORT`. No post routes or business behavior exist, so none is claimed or tested. |
| Lint and format | ESLint `9.39.5`, `@eslint/js` `9.39.5`, `eslint-config-prettier` `10.1.9`, `globals` `16.5.0`, and Prettier `3.10.1`. Prettier preserves the existing single-quote style and uses automatic line-ending detection. |
| npm scripts | `npm test`, `npm run lint`, `npm run format`, and `npm run format:check`; existing `npm start` and `npm run dev` remain unchanged. |
| Dependency audit limitation | The existing Nodemon/minimatch dependency chain has two moderate findings, including GHSA-g3hv-75wg-m249, previously reported by `npm audit` and again summarized during `npm ci`. This task did not update those dependencies; track that remediation separately. |

The approved ESLint `9.39.5` version runs on the observed Node.js `v22.12.0`, but npm warns that this ESLint release is no longer supported. The approved version was retained; changing it requires human approval.

### Task #57 verification record

Commands were run from `posts/`, except `git diff --check`, which was run from the repository root.

| Command | Result |
|---|---|
| `node --version`; `npm --version` | Passed: Node.js `v22.12.0`; npm `10.9.0`. No runtime pin was added. |
| `npm ci` | Passed in the isolated Story #57 worktree: 193 packages added, 194 audited. npm warned that ESLint `9.39.5` is no longer supported and reported 2 moderate vulnerabilities; no audit fix was run. |
| `npm ls --depth=0` | Passed: installed versions match the approved ESLint/Prettier dependencies; Express `4.22.3` and Nodemon `3.1.14` remain installed. |
| `npm test` | Passed: 7 tests, 0 failures, including the 3 parser tests and 4 process-level tests. |
| `npm run lint` | Passed: ESLint checked `src`, `test`, and `eslint.config.js` with no diagnostics. |
| `npm run format` | Passed: Prettier formatted the new process test; other selected files were unchanged. |
| `npm run format:check` | Passed: all selected source, test, and configuration files match Prettier. |
| `npm start` with `PORT` unset | Manual smoke passed: service listened on port `4000`; the service process was stopped by its specific PID and the port was verified clear. |
| `$env:PORT='4101'; npm start` | Manual smoke passed: service listened on port `4101`; the service process was stopped by its specific PID and the port was verified clear. |
| `$env:PORT='invalid'; npm start`; `$env:PORT='65536'; npm start` | Manual smoke passed: both exited `1` and printed the expected invalid-port message. |
| `$env:PORT='4102'; npm run dev` | Manual smoke passed: Nodemon started the service on port `4102`; Nodemon and its service child exited after stopping the specific supervisor PID, and the port was verified clear. |
| `git diff --check` | Passed from the repository root. |

The long-running manual `npm start` and `npm run dev` shells reported `-1` after their service processes were deliberately stopped; startup output, process termination, and port clearance were separately verified. An initial scripted cleanup attempt was rejected before it launched a service; the smoke checks were then run with explicit process IDs. These were harness limitations, not application test failures.

The same script names are the intended convention for other applications as they are initialized, but this Task #57 change configures and validates Posts only. It does not configure other applications, establish CI, or claim coverage for uninitialized services or client behavior.

## 10. Task #58 GitHub Actions CI

### Workflow behavior

The workflow is defined in `.github/workflows/ci.yml`.

| Setting | Configuration |
|---|---|
| Pull request trigger | Runs when a pull request targets `main`; pushes to the PR branch update the same PR and trigger another run. |
| Main branch trigger | Runs when commits are pushed to `main`, including commits introduced by a merged PR. |
| Runner | GitHub-hosted `ubuntu-latest`. |
| Permissions | `contents: read` only. |
| Checkout | `actions/checkout@v7`. |
| Node.js setup | `actions/setup-node@v7`, `node-version: '22.x'`. |
| Dependency cache | npm cache keyed using `posts/package-lock.json`. |
| Install | `npm ci` from `posts/`, using the committed lockfile. |
| Automated checks | `npm test`, `npm run lint`, and `npm run format:check`, executed in sequence. |

The job is Posts-only because Posts is currently the only application with a committed lockfile and configured test, lint, and formatting scripts. A failing command fails the job and produces an unsuccessful GitHub Actions check.

### Coverage and governance boundaries

- The workflow does not claim coverage for the client, Comments, Event Bus, Moderation, or Query; those components do not yet have applicable validation scripts and lockfiles.
- No build check is configured because no backend build step exists for the current Posts service.
- The workflow does not deploy, publish releases, provision infrastructure, access production credentials, or change branch protection.
- CI results are validation evidence, not human review or acceptance. Story #59 separately addresses branch protection and merge policy.
- The workflow uses major-version action tags (`v7`); the Node.js application runtime remains unpinned in repository manifests.

### Verification status

The workflow definition is committed in the Story #58 branch. Local Posts validation remains covered by the Task #57 verification record above. Actual GitHub Actions execution on the Story #58 pull request is pending and must be recorded after the PR is opened; no successful CI run is claimed here.


## 10. GitHub Actions CI (Story #58)

The repository workflow at `.github/workflows/ci.yml` runs the existing Posts validation baseline in GitHub Actions.

| Workflow property | Configuration |
|---|---|
| Workflow name | `CI` |
| Triggers | Pull requests targeting `main`; pushes to `main` |
| Job | `posts-validation` |
| Runner | `ubuntu-latest` |
| Runtime | Node.js `22.x` (latest available patch in the 22.x line at workflow execution) |
| Dependency installation | `npm ci` from `posts/`, using `posts/package-lock.json` |
| Permissions | `contents: read` |
| Actions | `actions/checkout@v4` and `actions/setup-node@v4` |

The job executes these commands in order from `posts/`:

1. `npm ci`
2. `npm test`
3. `npm run lint`
4. `npm run format:check`

A failed command fails the job and is reported as an unsuccessful GitHub Actions check on the pull request. The workflow does not run `npm run format`, because that command modifies files; CI uses the read-only `format:check` command.

**Coverage boundary:** CI currently validates Posts only. The Client, Comments, Event Bus, Moderation, and Query applications do not yet have initialized validation commands and are intentionally not included. No build check is configured because no applicable build script exists for the initialized Posts service.

**Verification status:** The workflow configuration is committed on the Story #58 implementation branch. Successful execution on GitHub Actions, including a controlled failure-path check, remains pending until the branch is pushed and a pull request is opened. A workflow file or successful local validation alone is not evidence that GitHub Actions has executed successfully.

CI is independent evidence for the configured checks; it does not replace human review or acceptance.
