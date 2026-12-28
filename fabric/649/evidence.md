---
plane: Fabric
spotultra_id: "649"
operation_id: Items_UpdateVariableLibrary
capability: variable-libraries/variable-library/update
method: PATCH
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 649 — Items_UpdateVariableLibrary

## Spec source

`tools/sources/authoring/variable-libraries/actions/variable-library.json` — the operation located by `"x-spotultra-spotultra-id": "649"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/variable-libraries/actions/variable-library.json` (spec record)

Updates the properties of the specified variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["patch"].description`)
Required Delegated Scopes: VariableLibrary.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["patch"].description`)
Request body (`UpdateVariableLibraryRequest`): `displayName` (string) — "The VariableLibrary display name. The display name must follow naming rules according to item type." (`definitions["variableLibrary.CreateVariableLibraryRequest"].properties.displayName.description`); `description` (string) — "The VariableLibrary description. Maximum length is 256 characters." (`definitions["variableLibrary.CreateVariableLibraryRequest"].properties.description.description`); `properties` (VariableLibraryProperties) — contains `activeValueSetName`.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/cicd/variable-library/automate-variable-library.md

"Update a variable library: Update a variable library's properties. You can also update the active value set by using the `VariableLibraryProperties` parameter."
"The variable library REST APIs support service principals."

### https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/update-variable-library

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}`. Path parameters: `workspaceId` (string uuid, required) and `variableLibraryId` (string uuid, required).
Response 200 OK returns a `VariableLibrary` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties.activeValueSetName`.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.
Sample request PATCHes `displayName`, `description`, and `properties.activeValueSetName`; sample response reflects the updated `displayName`, `description`, `type`, `workspaceId`, `id`, `properties.activeValueSetName`, and `sensitivityLabel`.

### https://learn.microsoft.com/en-us/fabric/cicd/variable-library/automate-variable-library

Rules for the active value set: one per library; protected from deletion until another set is made active; chosen independently by each deployment pipeline stage.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take optional `displayName` and `description`, were each sent with an empty body, and each
answered 400 with error code `InvalidInput` and the detail `InvalidParameter`: `UpdateArtifactRequest
should have at least one valid field to update`. That detail names Fabric's shared item update
request rather than one item type, so the spec copy gives `variableLibrary.UpdateVariableLibraryRequest` `minProperties: 1` too, and
the contract's body root carries `min_properties: 1`: a request must send at least one of
`displayName`, `description` and `properties`.

On 2026-12-27 and 2026-12-28 (UTC), in a development tenant, new libraries with and without value
sets had `Default value set` in `activeValueSetName`. With another value set active, sending that
name was accepted, and the reply gave it as the active one. The name of no value set was refused with
400 `DependencyNotFound`. `TEST` was accepted for a value set `test`.

A `description` of 319 characters was refused with 400 `InvalidInput`, whose detail
`InvalidParameter` gives 256 as the most. The spec copy therefore gives the `description` of
`variableLibrary.UpdateVariableLibraryRequest` `maxLength: 256`.

## Upstream change

The spec copy was brought to `variableLibrary/swagger.json` paths["/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
