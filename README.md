# Agentic Blog — AI-First SDLC Experiment

This repository is an Agentic Engineering Lab for studying and applying AI-first software development and agentic engineering principles by rebuilding an existing event-driven blog application.

## Status

Project foundation in progress. The Posts service has a minimal runnable Express server and local validation baseline. It does not yet implement post behavior. The other five application components remain scaffolds. See [Project Status and Next Steps](docs/project-status.md) for the current GitHub issue state, validation evidence, and recommended work sequence.

## Local Development Configuration

Local development conventions (ports, service connectivity, environment variables, startup order, and local-vs-Kubernetes networking) are documented in:

- [Local Development Configuration and Service Connectivity Conventions](docs/implementation/local-development-configuration.md)

### Component Ports (expected local conventions)

| Component | Expected port | Status |
|---|---:|---|
| Client | 3000 | Convention (CRA/k8s-verified) |
| Posts | 4000 | Implemented default; `PORT` override supported |
| Comments | 4001 | Legacy-verified |
| Query | 4002 | Legacy-verified |
| Moderation | 4003 | Legacy-verified |
| Event Bus | 4005 | Legacy-verified |

> Posts port behavior is implemented; the other entries remain expected local conventions. See the linked document for evidence, proposed environment variables, assumptions, and boundaries.

### Posts validation commands

From `posts/`, run `npm test`, `npm run lint`, and `npm run format:check` to validate the current Posts foundation. Use `npm run format` separately when you intentionally want Prettier to modify files. GitHub Actions runs the same read-only checks for pull requests targeting `main` and pushes to `main`; see [Development and Validation Foundations](docs/implementation/development-and-validation-foundations.md) for CI scope and coverage gaps. These checks do not validate post business behavior or the other application components.

## Key Documentation

- [Product Context](docs/product/product-context.md)
- [Architecture Overview](docs/architecture/architecture-overview.md)
- [Target Architecture](docs/architecture/target-architecture.md)
- [Technology Stack Baseline](docs/discovery/technology-stack.md)
- [Project Structure](docs/implementation/project-structure.md)
- [Development and Validation Foundations](docs/implementation/development-and-validation-foundations.md)
- [Implementation Plan](docs/implementation/implementation-plan.md)

## Boundaries

- The legacy blog application is a read-only reference; do not modify it.
- Reproduce the legacy baseline before introducing architectural improvements.
- Humans own product, architecture, and release decisions; AI-assisted changes require review.
