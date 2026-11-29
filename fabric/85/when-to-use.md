---
plane: Fabric
spotultra_id: "85"
operation_id: Items_ListItems
capability: tenant-inventory-audit/admin-items/list
method: GET
path: /v1/admin/items
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 85 — Items_ListItems

## Use this when

- You're a Fabric administrator and need to inventory every active Fabric and Power BI item across the whole tenant, not just one workspace.
- You want to audit which items exist on a particular capacity, across every workspace that uses it.
- You need to find every item of a specific type — for example every Lakehouse or every Report — tenant-wide, for a compliance or governance review.
- You want to scope a tenant-wide item scan down to a single workspace's items without switching to a workspace-level API.
- You're building a periodic tenant inventory job and need to page through the full item catalog using the continuation token.
- You need each item's creator and default identity information as part of a tenant-wide ownership or security audit.
