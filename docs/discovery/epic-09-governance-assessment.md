# EPIC-09 Governance Discovery, Assessment and Implementation Planning

**Status:** Assessment prepared for human review
**Assessment date:** 2026-12-01
**Scope:** Repository-level governance discovery and planning only
**Stories:** #54–#59 under EPIC-09

## 1. Purpose and Scope

This assessment reviews the current repository evidence for AI-assisted engineering governance and recommends a practical implementation sequence for EPIC-09 — Agentic Engineering Governance & Automation.

This is a discovery and planning artifact. It does not implement governance controls, modify application code, create templates or workflows, or change GitHub settings.

The assessment distinguishes between:

- **Implemented and verified:** directly observed in repository files or structure.
- **Documented:** a process or rule is described, but technical enforcement is not established.
- **Partially implemented:** some evidence exists, but the control is incomplete or not independently verified.
- **Planned:** a future control or approach is described but is not present.
- **Missing:** no corresponding repository artifact was found.
- **Unknown:** evidence was not available to establish the state.

## 2. Executive Summary

The repository has meaningful human-authored guidance for AI collaboration, project boundaries, architecture, and incremental work. These practices are primarily **documented guidance**. No repository evidence was found for issue or pull request templates, automated tests, linting or formatting configuration, GitHub Actions CI, or branch protection configuration.

The Posts service is initialized with an Express entry point, start/development scripts, and a lockfile. The other five application directories contain placeholder manifests only. The Task #13 completion report records startup and port-validation evidence; those checks were not independently rerun during this assessment. The user confirmed in the assessment conversation that Task #13 is complete.

The main governance risks are:

1. Important review and approval practices are not technically enforced.
2. No automated checks or CI currently provide repeatable change validation.
3. Repository status documentation is inconsistent: the README and development-foundations document describe all six components as uninitialized, despite the Posts implementation and Task #13 report.
4. The implementation breakdown refers to a future Jira migration, while current project practices and the EPIC-09 task use GitHub Issues. The intended work-tracking source of truth should be clarified.
5. GitHub issue details and repository settings were unavailable; story acceptance criteria, current issue status, branch rules, and bypass permissions therefore remain unknown.

Recommended sequence: strengthen instructions (#54), create issue and PR templates (#55–#56), establish local validation scripts (#57), add CI for the checks that are actually runnable (#58), and only then require those checks and human review through repository rules (#59).

## 3. Repository Discovery and Evidence Sources

### 3.1 Files inspected

- Project guidance and root configuration: [`AGENTS.md`](../../AGENTS.md), [`README.md`](../../README.md), and [`.gitignore`](../../.gitignore).
- Project workflow and implementation: [`ai-first-sdlc-learning-guide.md`](../ai-first-sdlc-learning-guide.md), [`implementation-plan.md`](../implementation/implementation-plan.md), [`implementation-breakdown.md`](../implementation/implementation-breakdown.md), [`epic-catalog.md`](../implementation/epics/epic-catalog.md), [`development-and-validation-foundations.md`](../implementation/development-and-validation-foundations.md), [`local-development-configuration.md`](../implementation/local-development-configuration.md), [`project-structure.md`](../implementation/project-structure.md), and [`ticket-13-completion-report.md`](../implementation/ticket-13-completion-report.md).
- Discovery and architecture: [`technology-stack.md`](./technology-stack.md), [`issue-9-investigation-results.md`](./issue-9-investigation-results.md), [`issue-10-structure-verification.md`](./issue-10-structure-verification.md), [`architecture-decision-records.md`](../architecture/architecture-decision-records.md), and [`target-architecture.md`](../architecture/target-architecture.md).
- Requirements: [`product-context.md`](../product/product-context.md), [`functional-requirements.md`](../requirements/functional-requirements.md), [`non-functional-requirements.md`](../requirements/non-functional-requirements.md), [`user-stories.md`](../requirements/user-stories.md), and [`acceptance-criteria.md`](../requirements/acceptance-criteria.md).
- Application structure and code: manifests for all six components, plus `posts/src/index.js` and `posts/package-lock.json`.
- The user-provided Task #54 brief, which defines the discovery scope and titles/objectives for stories #54–#59.

### 3.2 Direct repository observations

- No `.github` files were found in the repository listing. No issue templates, pull request template, or GitHub Actions workflows were present.
- No test files, test scripts, lint or format configuration, or root `package.json` were found.
- Posts has an Express dependency, `start` and `dev` scripts, a lockfile, and an entry point that validates `PORT` and listens on the configured port.
- Client, Comments, Event Bus, Moderation, and Query manifests contain only minimal package metadata; no source files or app scripts were found for those components.
- `.gitignore` excludes environment files, dependency directories, and common build output. Ignore rules reduce accidental tracking but do not prevent already-tracked secrets or enforce access restrictions.
- The Task #13 completion report records startup, custom-port, and invalid-port checks. Runtime checks were not repeated as part of this assessment.

### 3.3 Access limitations

GitHub issues #53–#59, pull requests, Git history, repository settings, branch protection, rulesets, and bypass permissions were not accessible in this assessment session. The final Git status check, performed after creating this document, showed only this new file as untracked. The story analysis below uses the pasted Task #54 brief for story names and broad scope; it does not invent issue-specific acceptance criteria or statuses.

## 4. Current Governance Maturity

### Layer 1 — Agent instructions and repository context

**Purpose:** Give agents reliable project context, boundaries, and expected collaboration behavior.

**Implemented and verified:** `AGENTS.md` exists and covers project objectives, legacy-repository boundaries, human accountability, incremental work, and reporting expectations. Architecture and discovery documents provide additional technical context.

**Documented, not technically enforced:** The instructions require context inspection, scope discipline, human review, and explicit reporting. They do not technically restrict an agent's permissions or prevent an action.

**Partial or missing:** The instructions do not define a detailed instruction precedence model, a concise approval matrix, or a structured way to handle conflicting/stale documentation. The repository has several separate documents that need their authority and status to remain clear.

**Risk and recommendation:** An agent may rely on stale or conflicting documentation, or interpret general review language inconsistently. Keep `AGENTS.md` concise and repository-wide; link to authoritative task, architecture, and validation documentation instead of duplicating it. State how to handle uncertainty and approval-required decisions.

### Layer 2 — Task governance

**Purpose:** Ensure work is bounded, traceable, testable, and sufficiently clear for execution.

**Implemented and verified:** The learning guide describes an issue-led workflow. The supplied Task #54 brief has explicit scope, prohibited actions, phases, evidence expectations, and a human approval checkpoint.

**Documented:** Implementation planning and requirements documents provide task decomposition, traceability, and acceptance criteria conventions.

**Missing or unknown:** No reusable issue templates were found. The acceptance criteria and current status for #53–#59 could not be inspected. [`implementation-breakdown.md`](../implementation/implementation-breakdown.md) says the hierarchy will eventually be transferred to Jira, while current project documentation and this task use GitHub Issues.

**Risk and recommendation:** Inconsistent issue content can lead agents to invent requirements. Establish the work-tracking source of truth and use issue templates to elicit goal, scope, exclusions, acceptance criteria, dependencies, validation, and approval needs.

### Layer 3 — Execution and evidence governance

**Purpose:** Keep implementation bounded and require evidence proportionate to the change.

**Implemented and verified:** The learning guide and `AGENTS.md` describe incremental implementation and human review. The Task #13 report records changed files and runtime smoke evidence; the Posts package and source files are present.

**Documented or partially implemented:** The documented workflow includes planning and review, but no PR template or automated process enforces it. Task #13 checks are recorded, not independently rerun for this assessment.

**Inconsistency:** `README.md` says the six components are uninitialized and there is no application source, which conflicts with the Posts entry point, manifest, and Task #13 report. `development-and-validation-foundations.md` similarly describes all six apps as placeholders.

**Risk and recommendation:** Stale status undermines trust in completion reports and can send future work in the wrong direction. Keep current status and evidence synchronized, and identify whether statements describe a historical snapshot or current state.

### Layer 4 — Automated quality gates

**Purpose:** Detect regressions and configuration errors consistently and repeatably.

**Implemented and verified:** Posts has start/development scripts and a package lockfile. `.gitignore` covers common generated files.

**Missing:** No application test suite or test script, linting/formatting setup, build validation, CI workflow, or PR check was found. Other application manifests are not initialized.

**Risk and recommendation:** Changes can merge without any automated evidence and future components may establish inconsistent validation. Agree on local scripts first, use Posts as the initial practical target, and expand checks only as components become runnable.

### Layer 5 — Human governance and repository controls

**Purpose:** Keep important decisions and acceptance under human authority, with technical enforcement where appropriate.

**Documented:** Human ownership of product, architecture, and release decisions is stated in project guidance. `AGENTS.md` says human review is required.

**Missing or unknown:** No PR template was found. Repository rules requiring review or CI checks, restrictions on direct pushes, admin bypass behavior, and GitHub plan limitations are unknown because repository settings were not accessible.

**Risk and recommendation:** A documented review expectation can be bypassed by normal repository permissions. Once checks are stable, inspect repository capabilities and configure proportionate pull request, review, and status-check rules. Do not claim enforcement until saved settings are verified.

## 5. Story Analysis (#54–#59)

Issue-specific descriptions and acceptance criteria were not accessible. This analysis is based on the story titles and objectives in the supplied task brief.

### #54 — Strengthen repository-level agent instructions

- **Objective/current state:** Improve repository guidance. `AGENTS.md` already covers core project context and behavior.
- **Scope and decisions:** Refine existing guidance rather than replace it. Decide what belongs in `AGENTS.md` versus linked documentation, what actions require approval, and how to resolve stale or conflicting sources.
- **Dependencies and risks:** Best first step because templates and evidence practices should use the same terminology. Risk is duplication or turning the guidance file into a lengthy policy document.
- **Likely artifacts and evidence:** `AGENTS.md` and, if justified, links to existing docs. Review the diff for clarity, consistency, and no new authority or behavior beyond human-approved policy.

### #55 — Create reusable GitHub issue templates

- **Objective/current state:** Standardize task inputs. No issue templates were found.
- **Scope and decisions:** Decide required prompts and whether to distinguish feature work from bugs. Useful fields include goal, context, scope, exclusions, acceptance criteria, dependencies, validation, and human decisions.
- **Dependencies and risks:** Align with #54; can be developed in parallel with #56 after instruction terms are clear. Templates guide users but do not prevent bypass if blank issues remain enabled.
- **Likely artifacts and evidence:** `.github/ISSUE_TEMPLATE/` files. Validate rendering and ensure fields are clear by creating test issues or previewing forms; do not modify real issues as part of template validation.

### #56 — Create pull request template and evidence requirements

- **Objective/current state:** Standardize implementation and validation reporting. No PR template was found.
- **Scope and decisions:** Request issue linkage, summary, scope, exact checks/results, limitations, and reviewer attention. Keep evidence proportional: screenshots for UI changes, commands and output for code, and review of rendered output for documentation.
- **Dependencies and risks:** Align with #54 and may proceed with #55. Excessive checklists can become uninformative boilerplate.
- **Likely artifacts and evidence:** A PR template under `.github/`. Preview against at least a documentation-only and code-change example. The template prompts evidence; it does not validate it.

### #57 — Establish automated testing, linting, and formatting

- **Objective/current state:** Provide repeatable local validation. No such setup was found; Posts is the only initialized application.
- **Scope and decisions:** Select test, lint, and format tools with human approval. A low-dependency backend option is Node's built-in `node:test`, subject to an agreed Node baseline and useful testable behavior. The future React client has a separate CRA test path. ESLint and Prettier are common options but add dependencies and configuration. Preserve the current per-app package structure unless changing it is explicitly approved.
- **Dependencies and risks:** Local commands should exist and work before CI depends on them. Risk: adding configuration across empty apps creates upkeep without meaningful validation.
- **Likely artifacts and evidence:** Scripts and test/config files in initialized packages. Demonstrate that checks pass and can detect a representative failure; document checks not yet applicable to scaffold-only apps.

### #58 — Configure GitHub Actions continuous integration

- **Objective/current state:** Automate agreed checks on pull requests. No workflow was found.
- **Scope and decisions:** Choose trigger events, runtime, packages, and failure reporting. Use lockfiles with `npm ci`; initially run only checks for packages that have scripts and lockfiles.
- **Dependencies and risks:** Depends on #57 for stable local commands. Expanding CI to uninitialized services would produce misleading failures or false confidence.
- **Likely artifacts and evidence:** Workflow files under `.github/workflows/`. Verify the workflow on a pull request, including that failures are surfaced and the baseline succeeds. Do not add secrets or deployment behavior to the initial CI scope without approval.

### #59 — Configure branch protection and merge policies

- **Objective/current state:** Enforce review and required checks at merge time. Current settings are unknown.
- **Scope and decisions:** Verify GitHub plan and settings first. Decide eligible review count, required CI checks, direct-push/force-push/deletion rules, and administrator bypass policy.
- **Dependencies and risks:** Depends on stable CI checks from #58. Strict rules can block a small or single-maintainer project if no eligible reviewer is available; bypass permissions can weaken the intended control.
- **Likely artifacts and evidence:** Repository ruleset or branch-protection settings, not necessarily repository files. Verify saved settings and test a PR that lacks approval or required checks.

## 6. Dependencies and Recommended Sequence

1. **#54 — Agent instructions:** agree on the behavior, approvals, and authoritative context expected of agents.
2. **#55 and #56 — Issue and PR templates:** proceed in parallel once #54 terminology is settled. These standardize task inputs and review evidence.
3. **#57 — Local validation:** choose and demonstrate the test/lint/format commands before automating them. Start with Posts and expand as apps are initialized.
4. **#58 — CI:** run the agreed commands with reproducible dependency installation. Include only packages that are ready for those checks.
5. **#59 — Repository enforcement:** require stable checks and human review after confirming repository capabilities and reviewer availability.

This order creates an understandable path from guidance, to structured tasks, to evidence, to repeatable checks, and finally to technical enforcement. It avoids making undefined or flaky checks merge blockers.

## 7. Technical Recommendations and Trade-offs

### Agent instructions

Keep repository-wide rules in `AGENTS.md`; keep detailed product, architecture, and validation guidance in their existing documents. Define explicit approval triggers for scope changes, new dependencies, architecture deviations, and repository-wide automation. Links to authoritative docs reduce duplication but require those docs to stay current.

### Issue and PR templates

Use focused templates rather than one large form. Include task goal, scope, exclusions, acceptance criteria, dependencies, and validation expectations in issues. PRs should connect work to an issue and report actual checks, results, limitations, and reviewer focus. Templates reduce omissions but remain advisory unless combined with technical controls.

### Testing, linting, and formatting

Consider Node's built-in `node:test` for backend tests to avoid an extra test-runner dependency; trade-off: it may offer fewer conveniences than a third-party framework. For the client, CRA's test scripts are an option when that app is initialized. ESLint and Prettier are established options but introduce packages and configuration that must be maintained. Decide and validate the smallest useful setup before selecting dependencies.

Posts should be the first validation target, but only checks that exercise real behavior should be described as functional coverage. A successful process start is startup evidence, not proof of API correctness.

### CI

Use the same scripts developers run locally and install from committed lockfiles with `npm ci`. Add packages to CI as they become runnable. Do not imply that a workflow validates the entire system when only Posts is covered.

### Branch protection

Once CI is stable, consider requiring pull requests, at least one eligible human approval, and the agreed CI status checks; block force-pushes and deletion of the protected branch where appropriate. Verify plan availability, reviewer availability, and administrator bypass behavior before relying on enforcement.

## 8. Human Decisions and Approval Requirements

The following decisions should remain human-owned:

- Which policies belong in `AGENTS.md` and which approval triggers are mandatory.
- Whether feature and bug issues need separate templates and which template fields should be required.
- What evidence is mandatory for each class of PR without creating excessive overhead.
- Which test, lint, and format tools/dependencies to adopt, and which packages are initially in scope.
- Which CI events and checks should be required.
- What review count, status checks, bypass policy, and branch restrictions are appropriate and supported.
- Whether GitHub Issues or Jira is the authoritative work-tracking system.

The user approved the proposed Node.js/npm baseline and local development configuration conventions in the assessment conversation. The relevant repository docs still label those items proposed; this assessment records that conversational approval but does not modify those documents.

## 9. Risks, Assumptions, and Limitations

- GitHub issue bodies, issue statuses, Git history, repository settings, and branch protection were not accessible. The final Git status check showed only this assessment file as untracked; no conclusions are made about GitHub settings or issue state.
- Story analysis uses the supplied Task #54 brief; actual acceptance criteria and dependencies for #54–#59 should be checked against their GitHub issues before implementation.
- No application command was executed as part of this assessment. Task #13 runtime evidence is documented in its completion report, not independently rerun here.
- README and development-foundations status text conflicts with the inspected Posts implementation and Task #13 completion report.
- Functional requirements, acceptance criteria, and target architecture are marked draft/initial draft. EPIC-09 governance changes should not silently approve product or architecture decisions.
- `.gitignore` reduces accidental tracking of environment files but does not prevent committing a secret or enforce permissions.
- The local filesystem inspection found no `.github` artifacts, test files, CI workflows, root package manifest, or source in the five scaffold-only apps.

## 10. Target Governance Workflow

```mermaid
flowchart LR
  H[Human defines issue] --> I[Structured issue scope and criteria]
  I --> A[Agent reads AGENTS and project context]
  A --> P[Agent proposes plan]
  P --> H2[Human approves material decisions]
  H2 --> C[Agent implements bounded scope]
  C --> V[Local validation and evidence]
  V --> PR[PR records changes and evidence]
  PR --> CI[CI runs agreed quality checks]
  CI --> R[Human reviews code and evidence]
  R --> M[Protected merge if repository rules are enabled]
```

Instructions and templates guide behavior. Automated checks provide repeatable evidence. CI can report or block on failures, and branch rules can require checks and review if configured. The latter controls are not verified in this assessment.

## 11. Recommended Next Steps

1. Review the EPIC-09 story bodies and acceptance criteria in GitHub; confirm dependencies and statuses.
2. Reconcile the GitHub-versus-Jira source-of-truth inconsistency and stale project status documentation in a separately authorized task.
3. Implement #54, then #55 and #56.
4. Obtain human approval for #57 tool choices before changing manifests or adding configuration.
5. Implement #58 against checks that are locally reproducible.
6. Inspect GitHub repository capabilities and configure #59 only after CI checks are stable.

No governance control is implemented by this assessment. Human review is required before proceeding with any EPIC-09 implementation story.
