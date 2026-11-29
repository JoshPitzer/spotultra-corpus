---
plane: Fabric
spotultra_id: "85"
operation_id: Items_ListItems
capability: tenant-inventory-audit/admin-items/list
method: GET
path: /v1/admin/items
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 85 — Items_ListItems

## Operation

GET `/v1/admin/items` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a tenant-wide list of active Fabric and Power BI items across the entire tenant, not scoped to a single workspace or to items the caller happens to belong to. Results are organized across item categories — Fabric items, Datamarts, Reports, Dashboards, SemanticModels, Apps, and Dataflows — in that order.

The list can be narrowed with optional filters: `workspaceId` restricts results to items in one workspace, `capacityId` restricts to items assigned to a given capacity, `type` restricts to a specific item type, and `state` restricts to a given item state (currently only "active" is supported). Because the tenant can contain very large numbers of items, the operation is paginated: each request returns up to 10,000 records, and a continuation token retrieves the next batch.

## What it returns or changes

Each returned item entry includes its id, type, name, optional description, state, last updated date and time, the id of the workspace and capacity it belongs to, its folder id, the creator principal, its default identity (when applicable), and any applied tags. When more results remain, the response includes a `continuationToken` and `continuationUri` for fetching the next page. The `workspaceId`, `capacityId`, `type`, and `state` parameters change which items are included in the result set, not the fields returned per item.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: it returns items across the entire tenant, not just items the caller happens to have direct access to. The caller must be a Fabric administrator, or authenticate using a service principal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum 200 requests per hour. Up to 10,000 items are returned per page; the `continuationToken`/`continuationUri` pair is used to retrieve further pages. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
