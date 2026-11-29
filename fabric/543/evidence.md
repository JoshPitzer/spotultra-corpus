---
plane: Fabric
spotultra_id: "543"
operation_id: Items_DeleteOrgAppAudience
capability: apps/org-app-audiences/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 543 — Items_DeleteOrgAppAudience

## Spec source

`tools/sources/authoring/apps/actions/org-app-audiences.json` — the operation located by `"x-spotultra-spotultra-id": "543"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-app-audiences.json` (spec record)

Deletes the specified OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["delete"].summary`)
Permissions: the caller must have write permissions for the OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/delete-org-app-audience

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` and `orgAppAudienceId`, both required path parameters.
Responses: `200 OK` with no body on success.
429 Too Many Requests returns a `Retry-After` header.
Other error codes: `ItemNotFound` — the requested item was not found.
