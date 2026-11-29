---
plane: Fabric
spotultra_id: "544"
operation_id: Items_GetOrgAppAudience
capability: apps/org-app-audiences/get
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 544 — Items_GetOrgAppAudience

## Spec source

`tools/sources/authoring/apps/actions/org-app-audiences.json` — the operation located by `"x-spotultra-spotultra-id": "544"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-app-audiences.json` (spec record)

Returns properties of the specified OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["get"].summary`)
Permissions: the caller must have read permissions for the OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/get-org-app-audience

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` and `orgAppAudienceId`, both required path parameters.
The 200 response returns the `OrgAppAudience` object: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `defaultIdentity`, `properties` (including `oneLakeRootPath`), `tags`, and `sensitivityLabel` (when applied).
429 Too Many Requests returns a `Retry-After` header.
Other error codes: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
