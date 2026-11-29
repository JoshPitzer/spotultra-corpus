---
plane: Fabric
spotultra_id: "648"
operation_id: Items_GetVariableLibrary
capability: variable-libraries/variable-library/get
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 648 — Items_GetVariableLibrary

## Spec source

`tools/sources/authoring/variable-libraries/actions/variable-library.json` — the operation located by `"x-spotultra-spotultra-id": "648"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/variable-libraries/actions/variable-library.json` (spec record)

Returns properties of the specified variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["get"].description`)
Required Delegated Scopes: VariableLibrary.Read.All or VariableLibrary.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["get"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/cicd/variable-library/automate-variable-library.md

"Get a variable library: Retrieve properties of a variable library. You can also retrieve the active value set by using the `VariableLibraryProperties` parameter."
"The variable library REST APIs support service principals."

### https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/get-variable-library

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}`. Path parameters: `workspaceId` (string uuid, required) and `variableLibraryId` (string uuid, required). No other parameters.
Response 200 OK returns a `VariableLibrary` object with: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags` (ItemTag[]), `defaultIdentity` (Principal), `sensitivityLabel`, and `properties` (VariableLibraryProperties) containing `activeValueSetName` — the variable library's current active value set.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header indicating, in seconds, how long to wait before retrying.
Other status codes' common error code: `ItemNotFound` — the requested item was not found.
The sample 200 response is a `VariableLibrary` object showing `id`, `displayName`, `description`, `type` (the one member the contract marks always present), `workspaceId`, `properties.activeValueSetName`, and `sensitivityLabel`.

### https://learn.microsoft.com/en-us/fabric/cicd/variable-library/automate-variable-library

Active value sets are fixed at one per library, and deployment pipeline stages each choose theirs independently.

## Upstream change

The spec copy was brought to `variableLibrary/swagger.json` paths["/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
