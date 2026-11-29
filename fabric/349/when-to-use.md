---
plane: Fabric
spotultra_id: "349"
operation_id: Items_GetItem
capability: tenant-inventory-audit/admin-items/get
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 349 — Items_GetItem

## Use this when

- You're a Fabric administrator and already know an item's workspace id and item id, and need that item's full properties.
- You need to confirm an item's current state, owner (creator principal), or capacity assignment as part of a tenant-wide investigation.
- You're following up on a tenant-wide item list from a separate scan and need the full details of one particular item.
- You need to resolve an item that requires the `type` parameter — such as a Report, Dashboard, SemanticModel, App, or Dataflow — by supplying both its id and type.
- You need an item's applied tags or default identity without pulling the entire tenant item catalog.
