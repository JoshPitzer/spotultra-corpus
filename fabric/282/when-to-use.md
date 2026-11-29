---
plane: Fabric
spotultra_id: "282"
operation_id: Items_UpdateEventhouse
capability: eventhouse/eventhouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 282 — Items_UpdateEventhouse

## Use this when

- You want to rename an existing eventhouse to something more meaningful.
- You need to add or correct the description on an eventhouse.
- You're standardizing naming conventions across eventhouses and need to update their display names.
- You want to clarify what an eventhouse is used for by updating its description, without touching its data.
- You need to fix a typo in an eventhouse's name or description.
- You're relabeling an eventhouse after its purpose has changed, while keeping the same underlying item and data.
