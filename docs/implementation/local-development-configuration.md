# Local Development Configuration and Service Connectivity Conventions

**Status:** Proposed conventions (Task #11)  
**Scope:** Configuration and documentation only for Task #11; that task made no application initialization, source code, dependency, npm script, or runtime changes.
**Dependencies:** [Task #9 — Confirm technology stack](../discovery/technology-stack.md), [Task #10 — Establish application project structure](./project-structure.md).  
**Evidence base:** [Issue #9 investigation results](../discovery/issue-9-investigation-results.md), [Issue #10 structure verification](../discovery/issue-10-structure-verification.md), read-only inspection of legacy source at `C:\Users\bernlt\OneDrive\Desktop\Projetos\blog`.

## Purpose

This document records a local development configuration contract established before application implementation began. It establishes conventions for ports, environment variables, service connectivity, and startup order. It does **not** make the applications runnable or claim runtime connectivity has been tested. Task #13 later initialized the Posts service; its current status is documented in [development-and-validation-foundations.md](./development-and-validation-foundations.md).

## 1. Local Service Topology

| Component | Expected local port | Classification | Evidence |
|---|---:|---|---|
| Client | 3000 | Legacy-verified (CRA/k8s convention) | Legacy `client/package.json` uses `react-scripts start` (CRA default dev port 3000); legacy `infra/k8s/client-depl.yaml` exposes `client-srv` port 3000; legacy `infra/k8s/ingress-srv.yaml` routes `/` to `client-srv:3000`. Port is not explicitly pinned in legacy package.json. |
| Posts | 4000 | Legacy-verified and implemented | Legacy `posts/index.js` and Kubernetes manifests use port 4000. Task #13 records the new service's default port and `PORT` override behavior. |
| Comments | 4001 | Legacy-verified | Legacy `comments/index.js`: `app.listen(4001)`; legacy `infra/k8s/comments-depl.yaml` port 4001. |
| Query | 4002 | Legacy-verified | Legacy `query/index.js`: `app.listen(4002)`; legacy `infra/k8s/query-depl.yaml` port 4002. |
| Moderation | 4003 | Legacy-verified | Legacy `moderation/index.js`: `app.listen(4003)`; legacy `infra/k8s/moderation-depl.yaml` port 4003. |
| Event Bus | 4005 | Legacy-verified | Legacy `event-bus/index.js`: `app.listen(4005)`; legacy `infra/k8s/event-bus-depl.yaml` port 4005. |

**Notes:**
- All six port values match the existing Issue #9 investigation and legacy source/k8s manifests. No port was inferred from unrelated defaults.
- The Client port is the CRA development-server default and is corroborated by legacy Kubernetes manifests; it should be treated as an expected convention unless a future implementation explicitly configures `PORT`.
- At the time of Task #11, the repository contained scaffolds only. Task #13 later initialized Posts; the other five components remain uninitialized.

## 2. Backend Service Connectivity — Environment Variables

The following variables are **proposed implementation conventions** for future application code. They are **not** part of the original legacy implementation. Legacy services hardcode Kubernetes service DNS URLs (see Section 4).

| Variable | Consumers | Local default (example) | Purpose |
|---|---|---|---|
| `EVENT_BUS_URL` | Posts, Comments, Query, Moderation | `http://localhost:4005/events` | Base/event endpoint used by producers/consumers to publish events to or read events from the Event Bus. |
| `POSTS_SERVICE_URL` | Event Bus | `http://localhost:4000/events` | Event Bus fanout target for the Posts service. |
| `COMMENTS_SERVICE_URL` | Event Bus | `http://localhost:4001/events` | Event Bus fanout target for the Comments service. |
| `QUERY_SERVICE_URL` | Event Bus | `http://localhost:4002/events` | Event Bus fanout target for the Query service. |
| `MODERATION_SERVICE_URL` | Event Bus | `http://localhost:4003/events` | Event Bus fanout target for the Moderation service. |

**Convention rules:**

- Local development uses `localhost` with the ports in Section 1.
- Kubernetes deployments can supply cluster DNS Service URLs through the same variable names, without requiring application source-code changes (e.g., `EVENT_BUS_URL=http://event-bus-srv:4005/events`).
- Local `.env` files or shell environment variables are the intended local delivery mechanism; values must not be committed when they contain secrets. This task does not implement env-file loading.
- The exact variable-loading mechanism, defaults, and validation behavior are implementation concerns for subsequent tasks.

## 3. Frontend API Configuration

The frontend should use separate API base URL variables for the three backend concerns it accesses directly:

| Variable | Intended consumer | Local default (example) | Legacy access path (via ingress) |
|---|---|---|---|
| `REACT_APP_POSTS_BASE_URL` | Client (post creation) | `http://localhost:4000` | `http://posts.com/posts/create` routed to Posts |
| `REACT_APP_QUERY_BASE_URL` | Client (post/comment read model) | `http://localhost:4002` | `http://posts.com/posts` routed to Query |
| `REACT_APP_COMMENTS_BASE_URL` | Client (comment creation) | `http://localhost:4001` | `http://posts.com/posts/:id/comments` routed to Comments |

**Create React App convention:**

- Frontend environment variables must be prefixed with `REACT_APP_` to be exposed by Create React App.
- CRA incorporates `REACT_APP_*` variables at **build time** (and during the dev server start). Changing them requires restarting/rebuilding the client dev process; they are not runtime-injected into a static build after compilation.
- These are proposed conventions for future client implementation; no client source currently reads them.

**Local development approach:** The local configuration uses direct service base URLs and does **not** require introducing an ingress controller, reverse proxy, or local Kubernetes environment. This differs from the legacy topology, where ingress routed multiple paths on `posts.com` to different services.

## 4. Local Networking vs. Legacy Kubernetes Networking

| Concern | Legacy/Kubernetes model (verified) | Local development convention (proposed) |
|---|---|---|
| Service discovery | Kubernetes Service DNS names (e.g., `event-bus-srv`, `posts-clusterip-srv`, `comments-srv`, `query-srv`, `moderation-srv`). | `localhost` with component ports from Section 1. |
| Client-to-backend routing | NGINX Ingress on `posts.com`: `/posts/create` → Posts 4000, `/posts` → Query 4002, `/posts/?(.*)/comments` → Comments 4001, `/` → Client 3000. | Separate `REACT_APP_*_BASE_URL` variables pointing directly to local service ports; no ingress/reverse proxy. |
| Event Bus fanout | Hardcoded URLs in `event-bus/index.js` to `posts-clusterip-srv:4000`, `comments-srv:4001`, `query-srv:4002`, `moderation-srv:4003`. | `POSTS_SERVICE_URL`, `COMMENTS_SERVICE_URL`, `QUERY_SERVICE_URL`, `MODERATION_SERVICE_URL`. |
| Service-to-Event-Bus publish/replay | Hardcoded `http://event-bus-srv:4005/events` in Posts, Comments, Query, Moderation. | `EVENT_BUS_URL`. |
| Host assumptions | Requires `posts.com` host resolution and ingress controller. | No host-file or ingress requirement for the documented local convention. |

**Evidence references (legacy, read-only):** `posts/index.js`, `comments/index.js`, `query/index.js`, `moderation/index.js`, `event-bus/index.js`, `client/src/PostCreate.js`, `client/src/PostList.js`, `client/src/CommentCreate.js`, `infra/k8s/ingress-srv.yaml`, and service deployment/service manifests under `infra/k8s/` in `C:\Users\bernlt\OneDrive\Desktop\Projetos\blog`.

## 5. Proposed Startup Order

The following startup order is a **proposed convention** for local development. It has **not** been independently runtime-verified in this repository because no runnable applications exist yet.

| Order | Component | Rationale |
|---:|---|---|
| 1 | Event Bus (4005) | Receives events from producers and exposes event history for Query replay. |
| 2 | Posts (4000), Comments (4001), Moderation (4003) | Core/event-handling services; can be started after Event Bus is available. |
| 3 | Query (4002) | May attempt startup event replay from Event Bus; starting after Event Bus reduces replay misses. Legacy Query logs replay fetch errors but continues startup (`try/catch` in legacy `query/index.js`). |
| 4 | Client (3000) | User-facing UI; depends on backend APIs being reachable for meaningful interaction. |

**Caveat:** Startup order does not guarantee readiness or successful end-to-end behavior. Readiness checks, retry behavior, and runtime validation belong to future implementation/testing tasks.

## 6. Assumptions, Unresolved Decisions, and Dependencies

| Item | Type | Detail | Owner / next step |
|---|---|---|---|
| Node.js/npm versions | Unresolved | Legacy Dockerfiles use unpinned `node:alpine`; no Node/npm version is pinned in manifests. This task does not select or pin versions. | Task #12 / implementation decision. |
| Env var loading mechanism | Unresolved | How `.env` files are loaded (e.g., dotenv, shell export, script tooling) is not defined here. | Task #12/#13 implementation. |
| Default/fallback behavior | Unresolved | Whether future code should default to legacy k8s URLs, localhost URLs, or fail fast when variables are missing is not decided. | Implementation task; requires compatibility decision. |
| Client base URL granularity | Proposed | Three separate `REACT_APP_*_BASE_URL` variables avoid a local reverse proxy. Alternative designs (single base URL + proxy) are out of scope. | Confirm during client implementation. |
| Port configurability | Implemented for Posts; other services TBD | Posts reads `PORT`, defaults to `4000`, and validates the TCP port range, as recorded by Task #13. | Decide port configuration for each service as it is initialized. |
| Independent runnability | Posts initialized; other components not claimed | Task #13 records Posts startup evidence. This document does not claim that other components can be installed, started, or connected. | Later service implementation tasks. |
| Legacy `posts.com` / ingress | Legacy constraint | Legacy client hardcodes `posts.com` and relies on ingress path routing. Local convention replaces this with direct base URLs; no hosts-file or ingress setup is required by this convention. | Client implementation must apply the convention. |

## 7. What Is Not Yet Implemented

- Posts has a minimal listener and port validation; the other five component directories remain uninitialized.
- Posts has dependencies and npm scripts; the other five apps do not yet have runnable dependencies or scripts.
- No `.env`-file loader or service URL configuration is implemented; Posts reads `PORT` from `process.env` as recorded by Task #13.
- No service-to-service HTTP communication is implemented.
- No Docker Compose, Kubernetes, ingress, or reverse-proxy setup is added for local dev.
- No Node.js/npm version is selected or pinned.
- Posts has a focused test/lint/format baseline recorded in [development-and-validation-foundations.md](./development-and-validation-foundations.md); the other apps and CI remain uncovered.
- Task #13 records Posts startup validation. No claim is made that the other components can start, communicate, or pass acceptance tests.

## 8. Evidence Cross-Check

| Checked item | Result | Evidence |
|---|---|---|
| Posts port 4000 | Matches | Legacy `posts/index.js` `app.listen(4000)`; `posts-depl.yaml`/`posts-srv.yaml`; Issue #9 report. |
| Comments port 4001 | Matches | Legacy `comments/index.js` `app.listen(4001)`; `comments-depl.yaml`; Issue #9 report. |
| Query port 4002 | Matches | Legacy `query/index.js` `app.listen(4002)`; `query-depl.yaml`; Issue #9 report. |
| Moderation port 4003 | Matches | Legacy `moderation/index.js` `app.listen(4003)`; `moderation-depl.yaml`; Issue #9 report. |
| Event Bus port 4005 | Matches | Legacy `event-bus/index.js` `app.listen(4005)`; `event-bus-depl.yaml`; Issue #9 report. |
| Client port 3000 | Matches convention | CRA default + legacy `client-srv`/ingress port 3000; not pinned in package.json. |
| Legacy event-bus URL | `http://event-bus-srv:4005/events` | Verified in legacy Posts, Comments, Query, Moderation source. |
| Legacy event-bus fanout URLs | `posts-clusterip-srv:4000`, `comments-srv:4001`, `query-srv:4002`, `moderation-srv:4003` | Verified in legacy `event-bus/index.js`. |
| Legacy client URLs | `http://posts.com/posts/create`, `http://posts.com/posts`, `http://posts.com/posts/${postId}/comments` | Verified in legacy `PostCreate.js`, `PostList.js`, `CommentCreate.js`. |
| Proposed env var names | Not in legacy | No `process.env`/`REACT_APP_*` usage found in inspected legacy app source; documented as proposed conventions. |
| Task #11 source/runtime changes | None | Task #11 updated documentation only. |