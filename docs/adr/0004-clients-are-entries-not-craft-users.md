---
status: accepted
date: 2026-10-14
---

# Portal Clients are entries with magic-link login, not Craft user accounts

The client Portal gives each Client a dashboard and an MCP endpoint for their own projects. Craft's native answer is a user account per Client, which would require the Team or Pro edition and expose the control panel's login surface to outsiders. We decided Clients are entries; the module issues magic links for the Portal and per-Client API tokens for the Portal MCP. Reason: the free edition stays sufficient, the control panel stays private, and the Portal keeps its own threat model on its own subdomain.

## Consequences

- The module owns authentication (token issuance, expiry, revocation) and must be security-reviewed before the first Client gets access.
- Client documents are not CMS entries; they are ingested from client repos into a per-Client Typesense collection.
