---
plane: Fabric
spotultra_id: "551"
operation_id: Items_GetOrgApp
capability: apps/org-apps/get
method: GET
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 551 — Items_GetOrgApp

## Spec source

`tools/sources/authoring/apps/actions/org-apps.json` — the operation located by `"x-spotultra-spotultra-id": "551"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-apps.json` (spec record)

"Returns properties of the specified OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["get"].summary`)
Permissions: "The caller must have *read* permissions for the OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["get"].parameters[0].description`); `orgAppId` (path, required, uuid) — "The OrgApp ID." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["get"].parameters[1].description`)
Response 200 returns the `OrgApp` object: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `defaultIdentity`, `sensitivityLabel`, `tags`, and `properties` (`OrgAppProperties.oneLakeRootPath`, "OneLake path to the OrgApp root directory" (`definitions["orgApp.OrgAppProperties"].properties.oneLakeRootPath.description`)).
Other status codes: "Common error codes: ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgapp/items/get-org-app

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/orgApps/{orgAppId}`.
429 Too Many Requests: rate limit exceeded, with `Retry-After` header.

## Upstream change

The spec copy was brought to `orgApp/swagger.json` paths["/workspaces/{workspaceId}/orgApps/{orgAppId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
