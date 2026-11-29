---
plane: Fabric
spotultra_id: "550"
operation_id: Items_DeleteOrgApp
capability: apps/org-apps/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 550 — Items_DeleteOrgApp

## Spec source

`tools/sources/authoring/apps/actions/org-apps.json` — the operation located by `"x-spotultra-spotultra-id": "550"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-apps.json` (spec record)

"Deletes the specified OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["delete"].summary`)
Permissions: "The caller must have *write* permissions for the OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["delete"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["delete"].description`)
URI parameters: `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["delete"].parameters[0].description`); `orgAppId` (path, required, uuid) — "The OrgApp ID." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["delete"].parameters[1].description`)
Other status codes: "Common error codes: ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgapp/items/delete-org-app

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/orgApps/{orgAppId}`.
Responses: `200 OK` on success.
429 Too Many Requests: rate limit exceeded, with `Retry-After` header.
