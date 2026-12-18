---
plane: Fabric
spotultra_id: "641"
operation_id: Items_UpdateUserDataFunction
capability: user-data-functions/user-data-function/update
method: PATCH
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 641 — Items_UpdateUserDataFunction

## Spec source

`tools/sources/authoring/user-data-functions/actions/user-data-function.json` — the operation located by `"x-spotultra-spotultra-id": "641"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-data-functions/actions/user-data-function.json` (spec record)

Updates the properties of the specified UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/userdatafunction/items/update-user-data-function

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}`.
URI parameters: `workspaceId` (path, required, string uuid) — the workspace ID; `userDataFunctionId` (path, required, string uuid) — the UserDataFunction ID.
Request body (`UpdateUserDataFunctionRequest`): `displayName` (string, optional) — the UserDataFunction display name, must follow naming rules according to item type; `description` (string, optional) — the UserDataFunction description, maximum length 256 characters.
Response 200 OK returns the updated `UserDataFunction` object, which can carry `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
Sample request sends `displayName` and `description`; sample response returns the item with those updated values plus `type`, `workspaceId`, `id`.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `userDataFunction.UpdateUserDataFunctionRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `userDataFunction/swagger.json` paths["/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
