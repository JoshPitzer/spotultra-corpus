---
plane: Fabric
spotultra_id: "545"
operation_id: Items_UpdateOrgAppAudience
capability: apps/org-app-audiences/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 545 — Items_UpdateOrgAppAudience

## Spec source

`tools/sources/authoring/apps/actions/org-app-audiences.json` — the operation located by `"x-spotultra-spotultra-id": "545"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-app-audiences.json` (spec record)

Updates the properties of the specified OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["patch"].summary`)
Permissions: the caller must have read and write permissions for the OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/update-org-app-audience

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` and `orgAppAudienceId`, both required path parameters.
Request body (`UpdateOrgAppAudienceRequest`): `displayName` (must follow item-type naming rules) and `description` (maximum 256 characters) — both optional, but at least one is expected to make a change.
The 200 response returns the updated `OrgAppAudience` object reflecting the new `displayName`/`description`.
429 Too Many Requests returns a `Retry-After` header.
Other error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Upstream change

The spec copy was brought to `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
