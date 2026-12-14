---
plane: Fabric
spotultra_id: "87"
operation_id: SharingLinks_BulkRemoveSharingLinks
capability: tenant-inventory-audit/admin-items/bulk-remove-sharing-links
method: POST
path: /v1/admin/items/bulkRemoveSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 87 — SharingLinks_BulkRemoveSharingLinks

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` — the operation located by `"x-spotultra-spotultra-id": "87"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` (spec record)

Deletes all organization sharing links for the specified Fabric items. This action cannot be undone. (`paths["/v1/admin/items/bulkRemoveSharingLinks"]["post"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/items/bulkRemoveSharingLinks"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/admin/items/bulkRemoveSharingLinks"]["post"].description`)
Permissions: The caller must be a Fabric administrator. (`paths["/v1/admin/items/bulkRemoveSharingLinks"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/items/bulkRemoveSharingLinks"]["post"].description`)
Limitations: Maximum 10 requests per minute; each request can delete organization sharing links for up to 500 Fabric items; only Power BI Reports are supported. (`paths["/v1/admin/items/bulkRemoveSharingLinks"]["post"].description`)
`SharingLinksRemovalStatus` values: `Succeeded` — "All sharing links were removed" (`definitions["sharinglinks.SharingLinksRemovalStatus"]["x-ms-enum"].values[1].description`); `NotFound` — "The Fabric item ID, label or type wasn't found." (`definitions["sharinglinks.SharingLinksRemovalStatus"]["x-ms-enum"].values[0].description`)
`SharingLinkType` values: `OrgLink` — "The sharing link grants access to entire organization (default value)." (`definitions["sharinglinks.SharingLinkType"]["x-ms-enum"].values[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/sharing-links/bulk-remove-sharing-links

Use the LinksSharedToWholeOrganization PowerBI Admin REST API to get Power BI Reports shared via organizational sharing links.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/items/bulkRemoveSharingLinks`.
Request body: `items` (required, `ItemInfo[]` — each with item id and type) — a list of items; `sharingLinkType` (required) — specifies the type of sharing link to delete for each item.
Responses: 200 OK returns `BulkRemoveSharingLinksResponse` (request completed successfully); 202 Accepted (retrieving the definition is in progress) returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation; 429 Too Many Requests returns a `Retry-After` header; other status codes include `Forbidden` — the caller doesn't have permissions to call the API.
`BulkRemoveSharingLinksResponse` fields: `itemsRemoveSharingLinksStatus` (array of per-item id, type, and status) and `sharingLinkType`.

## Maintained response shape

The maintained response schema uses `itemRemoveSharingLinksStatus` for the per-item result collection. See the operation’s maintained spec record named above.
