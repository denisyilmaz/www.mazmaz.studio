---
status: accepted
date: 2026-10-14
---

# The Assistant runs inside the Craft module and returns Recompositions

The site is Craft 5 headless plus an Angular SSR frontend, and the Assistant could have lived in the Node process (Anthropic TypeScript SDK, tools over GraphQL), in a separate service, or in a framework such as Builder.io's Agent-Native (React, its own runtime and database). We decided the Assistant lives in a PHP module inside Craft: Claude writes, typesafe.ai's Jev takes typed decisions, and every capability (list projects, recompose, start brief, read a client's project) is defined once in an action registry and exposed to the Angular UI, to the Assistant as a tool, to the public MCP endpoint and to the Portal MCP. The frontend only renders the Recompositions the module returns. Reason: the data pool and the brain stay in one deployment, one registry serves four surfaces, and the frontend stays replaceable.

## Considered options

- Node-side Assistant in the Angular SSR server: better SDKs and streaming, but tools go through GraphQL and the registry would be split across two codebases. Kept as the fallback if PHP streaming misbehaves on the host.
- Agent-Native framework: the right pattern, the wrong stack (React, pre-1.0, replaces Craft as the pool).
