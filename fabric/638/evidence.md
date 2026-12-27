---
plane: Fabric
spotultra_id: "638"
operation_id: Items_CreateUserDataFunction
capability: user-data-functions/user-data-function/create
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 638 — Items_CreateUserDataFunction

## Spec source

`tools/sources/authoring/user-data-functions/actions/user-data-function.json` — the operation located by `"x-spotultra-spotultra-id": "638"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-data-functions/actions/user-data-function.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions"]["post"].description`)
Limitations: to create a UserDataFunction the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/userdatafunction/items/create-user-data-function

Creates a UserDataFunction in the specified workspace. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/userDataFunctions`.
Request body (`CreateUserDataFunctionRequest`): `displayName` (string, required) — the UserDataFunction display name, must follow naming rules according to item type; `description` (string, optional) — maximum length 256 characters; `definition` (`UserDataFunctionPublicDefinition`, optional) — the UserDataFunction public definition; `sensitivityLabelSettings` (`SensitivityLabelSettings`, optional) — the sensitivity label settings for the UserDataFunction.
Responses: `201 Created` returns the created `UserDataFunction` object. `202 Accepted` indicates the UserDataFunction is still provisioning, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error codes: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted; `WorkspaceItemsLimitExceeded` — workspace item limit exceeded.
The created item can be given a public definition made of one or more parts, each with a `path`, a `payload`, and a `payloadType` of `InlineBase64`.

## Upstream change

The spec copy was brought to `userDataFunction/swagger.json` paths["/workspaces/{workspaceId}/userDataFunctions"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
