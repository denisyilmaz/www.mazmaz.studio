---
status: accepted
date: 2026-10-14
---

# Block content is Matrix, not Neo

The ynm seed used Neo for three block fields: Project credits, Landing page highlights and the footer. We decided in 0B to run without Neo and build all block content with Matrix, whose blocks in Craft 5 are nested entries. The three fields were converted with Neo's own converter in a content migration, and Neo was uninstalled and removed from composer. Reason: one block model across the site, on Craft's native field, with no plugin dependency for core content.

## Consequences

- New block content is modelled as entry types on Matrix fields; Neo is not reinstalled.
- The conversion kept the field UIDs and gave each entry type its block type's UID, but block history on revisions was not converted.
- Vizy fields (rich text with blocks) are not covered by this decision; 0C decides whether they move to CKEditor with nested entries.
