---
plane: Fabric
spotultra_id: "563"
operation_id: Items_UpdateReflex
capability: reflexes/reflex/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 563 — Items_UpdateReflex

## Use this when

- A Reflex item's display name needs to change, for example to reflect a renamed process or a naming-convention cleanup.
- A Reflex item's description needs updating so it stays accurate for anyone browsing the workspace.
- You want to rename an existing Reflex item without touching its underlying data sources, rules, or actions.
- You're standardizing display names or descriptions across several existing Reflex items and need to update each one in place.
