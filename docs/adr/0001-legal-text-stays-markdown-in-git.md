---
status: accepted
date: 2026-10-14
---

# Legal text stays Markdown in git; Craft imports versioned Modules

Contracts (framework contract, annexes, data processing agreement) are drafted and reviewed by the lawyer as Markdown in the `www.denisyilmaz.de` repo. The Contract configurator in mazmaz needs that text, so the obvious move was to make Craft the editor. We decided the Markdown in git stays the single source of truth, tagged per version, and Craft imports each tagged version as read-only Module entries; Craft holds only the client-specific fill-ins (product table, conditions, contacts). Reason: lawyer review and diffs work in text, and a CMS edit would silently fork legal wording away from the reviewed version.

## Consequences

- A Contract always references a Module version (git tag). Re-rendering an old Contract reproduces the wording it was signed with.
- Changing legal wording is a git change plus an import, never a CMS edit.
