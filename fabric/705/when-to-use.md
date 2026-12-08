---
plane: Fabric
spotultra_id: "705"
operation_id: Items_ListDatamarts
capability: datamarts/datamarts/list-datamarts
method: GET
path: /v1/workspaces/{workspaceId}/datamarts
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 705 — Items_ListDatamarts

## Use this when

- Never. Retired: Microsoft no longer supports datamarts. Since 2025-11-01 they cannot be reached from workspaces, and since 2025-06-01 creating one creates a Fabric Warehouse instead. Use fabric/657 (`Items_ListWarehouses`) instead.
