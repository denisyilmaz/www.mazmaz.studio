---
status: accepted
date: 2026-10-14
---

# The ynm.studio database is cloned as the content seed

mazmaz takes over 18 of the 30 projects on ynm.studio, and ynm keeps running as an archive for now. A fresh Craft install with a scripted import was the clean option. We decided to clone the ynm Craft database, project config and asset bucket into the mazmaz Craft, upgrade it to 5.11, disable the German site, prune the sections and category groups mazmaz does not need, and add the new sections on top. Reason: the project texts, assets and relations come across intact in a day, where an import script plus re-linking media rights costs a week.

## Consequences

- The clone date is a content freeze. Anything edited on ynm after it has to be synced by hand.
- ynm handles and UIDs remain in project config until pruned; pruning is a deliberate step, not a side effect.
