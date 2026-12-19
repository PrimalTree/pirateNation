# Pirate Nation — Engineering case study

**Full-stack sports fan engagement | Next.js, TypeScript, Supabase, background workers**

## Problem and approach

A sports community needs a single game-day experience for scores, fan interaction, venue information and sponsorship engagement. The application combines public fan routes, administrative workflows, server-side API endpoints and asynchronous score processing.

## System overview

```mermaid
flowchart TD
    A[Fan web and PWA experience] --> B[Next.js application]
    C[Admin interface] --> B
    B --> D[API routes]
    D --> E[Supabase data and authentication]
    F[Score provider] --> G[Polling and worker queue]
    G --> E
    D --> H[Payment integration]
```

## Implementation evidence

| Area | Source |
| --- | --- |
| Public game-day experience | [Public routes](../app/(public)) |
| Administration | [Admin routes](../app/admin) |
| Server endpoints | [API routes](../app/api) |
| Database | [Supabase](../supabase) |
| Worker queue research | [Python implementation](../src) |
| Background jobs | [Cron jobs](../cron) |
| Build automation | [CI workflow](../.github/workflows/ci.yml) |

## Engineering considerations

The repository explores game-specific scheduling, retries, backoff and deduplication in its Python worker prototype. Its web stack uses shared packages and Supabase-backed data. The project also includes donation and sponsorship workflows.

The worker prototype uses in-memory storage and mock networking. Production readiness requires durable jobs, end-to-end authorization and payment tests, dependency review, repeatable builds and deployment verification. No production traffic, revenue, uptime or load-test results are asserted.

## Local development

See the [project README](../README.md) and [package manifest](../package.json) for setup and available commands. Configure only development credentials, and review the relevant service configuration before starting network-connected features.

**Status:** Application prototype with substantial implementation; current deployment and end-to-end functionality have not been independently verified.
