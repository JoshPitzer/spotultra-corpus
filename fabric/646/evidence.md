---
plane: Fabric
spotultra_id: "646"
operation_id: Items_CreateVariableLibrary
capability: variable-libraries/variable-library/create
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 646 — Items_CreateVariableLibrary

## Spec source

`tools/sources/authoring/variable-libraries/actions/variable-library.json` — the operation located by `"x-spotultra-spotultra-id": "646"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/variable-libraries/actions/variable-library.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/variableLibraries"]["post"].description`)
Required Delegated Scopes: VariableLibrary.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/variableLibraries"]["post"].description`)
Limitations: to create a VariableLibrary the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/variableLibraries"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/create-variable-library

Creates a variable library in the specified workspace. This API supports long running operations (LRO).
To create VariableLibrary with a public definition, refer to the VariableLibrary definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/variableLibraries`.
Request body fields: `displayName` (required) — the VariableLibrary display name, following naming rules according to item type; `description` — maximum length 256 characters; `folderId` — if not specified or null, the VariableLibrary is created with the workspace as its folder; `definition` — the VariableLibrary public definition (format `VariableLibraryV1` with definition parts); `sensitivityLabelSettings` — the sensitivity label settings for the VariableLibrary.
Responses: 201 Created returns a VariableLibrary object (with `displayName`, `description`, `type`, `workspaceId`, `id`, and optionally `sensitivityLabel`); 202 Accepted means the request was accepted and provisioning is in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers; 429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header; other status codes return common error codes InvalidItemType, ItemDisplayNameAlreadyInUse, and CorruptedPayload.
The VariableLibrary object returned includes `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` object of type VariableLibraryProperties containing `activeValueSetName` — the VariableLibrary's current active value set.

## Service behaviour

On 2026-12-27 and 2026-12-28 (UTC), in a development tenant, a `description` of 256 characters was accepted. One of 257 was refused with 400 `InvalidInput`, whose detail `InvalidParameter` gives 256 as the most. The spec copy therefore gives the `description` of `variableLibrary.CreateVariableLibraryRequest` `maxLength: 256`.

Creates without `description`, whose definition held the `.platform` part of another library, took the description from that part. Their name was the `displayName` of the request, not the one in the part. On 2026-12-28 (UTC), with a description in the request and another in the part, the one in the request was used.

## Upstream change

The spec copy was brought to `variableLibrary/swagger.json` paths["/workspaces/{workspaceId}/variableLibraries"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
