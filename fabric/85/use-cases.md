---
plane: Fabric
spotultra_id: "85"
operation_id: Items_ListItems
capability: tenant-inventory-audit/admin-items/list
method: GET
path: /v1/admin/items
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 85 — Items_ListItems

## 1. Tenant-wide item inventory for governance

A Fabric administrator needs a complete picture of every active item in the tenant — reports, lakehouses, notebooks, and more — to support a governance or compliance review. Calling this operation without filters, and paging through with the continuation token, returns the full tenant item catalog.

## 2. Auditing items on a specific capacity

An administrator is reviewing or decommissioning a Fabric capacity and needs to know exactly which items are hosted on it before taking action. Filtering the tenant-wide item list by `capacityId` surfaces every item assigned to that capacity, regardless of which workspace it lives in.

## 3. Finding every item of a given type tenant-wide

A security team wants to locate every Lakehouse — or any other single item type — across the whole organization to assess exposure. Filtering the list by the `type` parameter returns just the items of that type from every workspace in the tenant.
