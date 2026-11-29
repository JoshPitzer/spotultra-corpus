---
plane: Fabric
spotultra_id: "90"
operation_id: SharingLinks_RemoveAllSharingLinks
capability: tenant-inventory-audit/admin-items/remove-all-sharing-links
method: POST
path: /v1/admin/items/removeAllSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 90 — SharingLinks_RemoveAllSharingLinks

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` — the operation located by `"x-spotultra-spotultra-id": "90"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` (spec record)

Deletes all organization sharing links for all Fabric items in the tenant. This action cannot be undone. (`paths["/v1/admin/items/removeAllSharingLinks"]["post"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/items/removeAllSharingLinks"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/admin/items/removeAllSharingLinks"]["post"].description`)
Permissions: The caller must be a Fabric administrator. (`paths["/v1/admin/items/removeAllSharingLinks"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/items/removeAllSharingLinks"]["post"].description`)
Limitations: Maximum 10 requests per minute; only Power BI Reports are supported. (`paths["/v1/admin/items/removeAllSharingLinks"]["post"].description`)
`SharingLinkType` values: `OrgLink` — "The sharing link grants access to entire organization (default value)." (`definitions["sharinglinks.SharingLinkType"]["x-ms-enum"].values[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/sharing-links/remove-all-sharing-links

Use the LinksSharedToWholeOrganization PowerBI Admin REST API to get Power BI Reports shared via organizational sharing links.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/items/removeAllSharingLinks`.
Request body: `sharingLinkType` (required) — specifies the type of sharing link that is required to be deleted for all Fabric items in the organization.
Responses: 200 OK (request completed successfully); 202 Accepted (retrieving the definition is in progress) returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation; 429 Too Many Requests returns a `Retry-After` header; other status codes include `Forbidden` — the caller doesn't have permissions to call the API.
