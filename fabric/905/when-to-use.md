---
plane: Fabric
spotultra_id: "905"
operation_id: Assets_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 905 — Assets_Bulk_Add_(beta)

## Use this when

- I want to offer more items in a share I already have.
- I want to add a lakehouse or table item to a share as a mirrored OneLake item.
- I want to add items without rewriting the whole share definition.
- I have an empty share and want to give it content, without adding recipients at the same time.
