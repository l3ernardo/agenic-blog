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

The current repository is scaffolded but not initialized: each app directory contains a placeholder `package.json` (`name`, `private: true`) and `src/.gitkeep`; the client also has `public/.gitkeep`. No app dependencies, npm scripts, source code, tests, lint/format config, or CI workflows exist.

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

## 4. Per-Application Command Matrix

Status legend: **Legacy verified** = observed in legacy manifest/config; **Expected after initialization** = planned for new repo, not currently runnable; **Unavailable** = cannot execute now due to missing app/tooling; **Executed** = run during this task with recorded result.

| Application | Dependency install | Development | Start | Build | Test | Lint | Format | Status / evidence |
|---|---|---|---|---|---|---|---|---|
| Client | `npm install` | `npm start` (`react-scripts start`) | `npm start` (dev server) | `npm run build` (`react-scripts build`) | `npm test` (`react-scripts test`) | Not configured | Not configured | Legacy verified scripts in `blog/client/package.json`; **Unavailable** in current scaffold (no dependencies/scripts). No commands executed. |
| Posts | `npm install` | `npm run dev` (expected, nodemon) or `npm start` legacy-style | `npm start` (`node src/index.js` expected by Task #13 prompt; legacy used `nodemon index.js`) | Not applicable (no build step in legacy) | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization** for new repo; **Unavailable** now. No commands executed. |
| Comments | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |
| Event Bus | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |
| Moderation | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |
| Query | `npm install` | `npm run dev` (expected) | `npm start` (expected) | Not applicable | Not configured | Not configured | Not configured | Legacy verified: `start: nodemon index.js`; **Expected after initialization**; **Unavailable** now. |

**Command execution record (this task):** No application install/start/build/test/lint/format commands were executed because applications are not initialized. Documentation validation commands executed: `git status --short`, `git diff --stat`, file inspection, and web-source retrieval for runtime compatibility evidence.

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

## 6. Current Tooling and Validation Gaps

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
| `start` vs `dev` scripts for backends | Unresolved convention | Legacy used `start: nodemon index.js`. Task #13 prompt proposes `start: node src/index.js`, `dev: nodemon src/index.js`. | Approve per-task convention; document deviation from legacy when applied. |
| Entry-point path | Unresolved convention | Legacy used root `index.js`; scaffold has `src/`. `src/index.js` is consistent with scaffold. | Confirm in Task #13 and reuse for other services. |
| Lockfile policy | Unresolved | `package-lock.json` expected after install; commit policy should be explicit. | Confirm during Task #13. |
| CRA5 on Node 22 | Risk | Engine allows >=14; runtime issues possible with old transitive tooling. | Smoke-test client on selected Node when client is initialized. |
| Lint/format/CI tooling | Deferred gap | No tooling added now by design. | Separate approved tasks/decisions. |

## 8. Validation Performed (This Task)

| Check | Result | Notes |
|---|---|---|
| Repository/doc inspection | Completed | Inspected AGENTS, README, app manifests, Issue #9/#10/#11 docs, implementation docs, legacy manifests/entry points. |
| Legacy command/config inspection | Completed | Confirmed legacy scripts: client CRA scripts + eslintConfig; backends `nodemon index.js`; no backend test/lint scripts. |
| Runtime compatibility research | Completed | Retrieved official react-scripts 5.0.1 package.json, Node releases, Node 22.23.5 release, Node dist index, endoflife.date API. |
| Git diff/status inspection | Completed | Only intended documentation files changed; no app manifests/source/deps/tooling modified. |
| npm install/start/build/test | Not executed | Applications uninitialized; execution would be invalid/misleading. |
| Lint/format/CI runs | Not executed | No tooling established. |