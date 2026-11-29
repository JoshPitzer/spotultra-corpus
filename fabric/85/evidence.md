---
plane: Fabric
spotultra_id: "85"
operation_id: Items_ListItems
capability: tenant-inventory-audit/admin-items/list
method: GET
path: /v1/admin/items
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 85 — Items_ListItems

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` — the operation located by `"x-spotultra-spotultra-id": "85"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` (spec record)

Returns a list of active Fabric and PowerBI items. (`paths["/v1/admin/items"]["get"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/items"]["get"].description`)
This API supports pagination. A maximum of 10,000 records can be returned per request. With the continuous token provided in the response, you can get the next 10,000 records. (`paths["/v1/admin/items"]["get"].description`)
Page order: 1. Fabric items, 2. Datamarts, 3. Reports, 4. Dashboards, 5. SemanticModels, 6. Apps, 7. Dataflows. (`paths["/v1/admin/items"]["get"].description`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/items"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/items"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/items"]["get"].description`)
`capacityId` — the capacity ID of the workspace. (`paths["/v1/admin/items"]["get"].parameters[1].description`)
`state` — the item state; supported states are active. (`paths["/v1/admin/items"]["get"].parameters[2].description`)
`workspaceId` — the workspace ID. (`paths["/v1/admin/items"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/items/list-items

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/items`, with optional parameters `workspaceId`, `capacityId`, `state`, `type`, `continuationToken`.
`continuationToken` — continuation token used to get the next page of items.
`type` — the item's type.
Response `Items` object contains `itemEntities` (array of `Item`), plus `continuationToken` and `continuationUri` for the next result batch.
`Item` fields: `id`, `type`, `name`, `description`, `state`, `lastUpdatedDate`, `workspaceId`, `capacityId`, `folderId`, `creatorPrincipal`, `defaultIdentity`, `tags`.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header.
Other status codes: common error codes include `ItemNotFound`, `InvalidItemType`, and `InvalidItemState`.
