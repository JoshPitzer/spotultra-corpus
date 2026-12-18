---
plane: Fabric
spotultra_id: "552"
operation_id: Items_UpdateOrgApp
capability: apps/org-apps/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 552 — Items_UpdateOrgApp

## Spec source

`tools/sources/authoring/apps/actions/org-apps.json` — the operation located by `"x-spotultra-spotultra-id": "552"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-apps.json` (spec record)

"Updates the properties of the specified OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["patch"].summary`)
Permissions: "The caller must have *read and write* permissions for the OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["patch"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["patch"].description`)
Request body (`UpdateOrgAppRequest`): `displayName` (optional) — "The OrgApp display name. The display name must follow naming rules according to item type." (`definitions["orgApp.CreateOrgAppRequest"].properties.displayName.description`); `description` (optional, max 256 characters).
Other status codes: "Common error codes: ItemNotFound - The requested item was not found.; InvalidRequest - Invalid update request." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgapp/items/update-org-app

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/orgApps/{orgAppId}`.
URI parameters: `workspaceId` (path, required, uuid); `orgAppId` (path, required, uuid).
Sample request updates both `displayName` and `description` in one call: a `PATCH /v1/workspaces/{workspaceId}/orgApps/{orgAppId}` whose body carries those two optional string members.
Response 200 returns the updated `OrgApp` object.
429 Too Many Requests: rate limit exceeded, with `Retry-After` header.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `orgApp.UpdateOrgAppRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `orgApp/swagger.json` paths["/workspaces/{workspaceId}/orgApps/{orgAppId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
