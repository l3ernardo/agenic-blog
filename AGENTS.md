# Agent Instructions

## 1. Project Context

This repository is the Agentic Engineering Lab: a learning project rebuilding an event-driven blog while studying AI-first software development. The goal is to preserve the legacy application's essential architecture and behavior for the initial baseline, then consider improvements through explicit human decisions.

Humans own product intent, material scope and architecture decisions, risk acceptance, review, and final acceptance. Agents may investigate, plan, implement bounded work, validate it, and report evidence.

## 2. Project Boundaries

- The original blog application is a read-only reference. Never modify it.
- Make project changes only in this repository and within the current task's approved scope.
- Preserve the approved React client and five-backend-service architecture. Do not introduce product capabilities or architectural changes without explicit human approval and, where appropriate, a documented decision.
- Do not add dependencies, frameworks, agents, tools, runtime pins, or configuration conventions without task scope and human approval.
- Do not commit credentials, secrets, or sensitive environment configuration.
- Do not commit, push, merge, close issues, change repository settings, or perform other external or consequential actions unless explicitly authorized.

## 3. Discovering and Prioritizing Context

Before planning or editing:

1. Read this file and any applicable instructions in affected directories.
2. Read the current GitHub issue and its parent or linked issues when available. The issue defines the task scope and acceptance criteria; the parent Epic provides broader intent.
3. Inspect the project documents relevant to the task, including their status. Treat accepted decisions as authoritative for product and architecture constraints. Draft, proposed, or historical documents provide context but do not silently override accepted decisions.
4. Inspect the relevant source, tests, manifests, lockfiles, and current worktree state. Documentation describes intent; source and executed checks provide evidence of implementation.

Use the following documents as starting points and follow links relevant to the task:

- Product intent: [`docs/product/product-context.md`](docs/product/product-context.md).
- Requirements and acceptance criteria: [`docs/requirements/`](docs/requirements/).
- Architecture and decisions: [`docs/architecture/architecture-overview.md`](docs/architecture/architecture-overview.md), [`docs/architecture/target-architecture.md`](docs/architecture/target-architecture.md), and [`docs/architecture/architecture-decision-records.md`](docs/architecture/architecture-decision-records.md).
- Verified legacy technology baseline: [`docs/discovery/technology-stack.md`](docs/discovery/technology-stack.md).
- Implementation conventions and status: [`docs/implementation/`](docs/implementation/).
- Current project summary: [`README.md`](README.md). Verify status claims against current files and evidence; summaries can become stale.

If issue details or relevant context are unavailable, say so and ask for the missing information when it affects scope or a decision. If an issue conflicts with an accepted project decision, stop and ask the human rather than silently choosing one. Do not infer approval from a draft, a plan, or an agent's prior recommendation.

## 4. Task Workflow

For each task:

1. **Understand:** Identify the objective, acceptance criteria, exclusions, dependencies, and affected files.
2. **Inspect:** Review relevant documentation, implementation, tests, and existing changes. Preserve unrelated work; never overwrite it without authorization.
3. **Plan:** State the bounded approach, expected files, validation, assumptions, and material decisions before implementation.
4. **Get approval:** Obtain human approval before proceeding with material product, scope, architecture, dependency, runtime, configuration, permission, or repository-policy decisions. Stop and ask when requirements conflict or remain ambiguous enough to affect the result.
5. **Implement:** Make the smallest change that satisfies the approved scope. Keep directly dependent call sites and documentation consistent. Do not expand the task into unrelated cleanup.
6. **Validate:** Run the smallest relevant existing checks. Add focused tests for behavior introduced or fixed when appropriate. Do not claim a check passed unless it was run; explain checks that could not be run.
7. **Report:** Summarize changed files, exact validation commands and outcomes, evidence, assumptions, deviations, and unresolved risks or questions.
8. **Wait for human review and acceptance.** Do not describe work as accepted, merge it, or close its issue until the human does so or explicitly authorizes that action.

## 5. Scope, Decisions, and Stop Conditions

- Follow the current task and its acceptance criteria. Do not add features or change approved product behavior.
- Preserve accepted architecture and technology decisions. Propose deviations with their rationale and trade-offs; wait for approval before implementing them.
- Ask before adding or updating dependencies, changing runtime or configuration conventions, introducing tools, or changing repository-wide behavior.
- Ask before destructive changes, broad file moves, or actions that affect external systems or repository settings.
- If validation fails, report the failure and investigate within the approved scope. Do not hide failures with silent defaults or claim success without evidence.
- If unexpected existing changes conflict with the task, stop before touching the conflicting files and ask the human.

## 6. Evidence and Reporting

Report observable evidence, not confidence alone:

- List each changed file and connect the change to the task or acceptance criteria.
- Record commands, working directories, exit outcomes, and relevant results.
- Distinguish tests, builds, static inspection, and runtime smoke checks; they establish different things.
- State what was not checked and why.
- Identify assumptions, deviations, limitations, and unresolved decisions.
- Do not treat documentation of a process as proof of technical enforcement or runtime behavior.

## 7. Guidance, Enforcement, and Human Oversight

This file is behavioral guidance for AI assistants, not a security boundary or technical enforcement mechanism. Technical restrictions depend on actual permissions, automation, and repository settings; verify those controls before claiming they prevent an action. Automated checks provide evidence for the behaviors they cover, not proof that all behavior is correct. Human oversight remains responsible for review, approvals, and acceptance.
