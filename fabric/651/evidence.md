---
plane: Fabric
spotultra_id: "651"
operation_id: Items_UpdateVariableLibraryDefinition
capability: variable-libraries/variable-library/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 651 — Items_UpdateVariableLibraryDefinition

## Spec source

`tools/sources/authoring/variable-libraries/actions/variable-library.json` — the operation located by `"x-spotultra-spotultra-id": "651"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/variable-libraries/actions/variable-library.json` (spec record)

Updating the VariableLibrary's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].description`)

Permissions: The caller must have *read and write* permissions for the variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].description`)

Required Delegated Scopes: VariableLibrary.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].description`)

URI parameters: `variableLibraryId` (path, string uuid, required) — "The VariableLibrary ID." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].parameters[1].description`) `workspaceId` (path, string uuid, required) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].parameters[0].description`) `updateMetadata` (query, boolean, optional) — "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].parameters[2].description`)

Request body: `definition` (required, VariableLibraryPublicDefinition) — "VariableLibrary public definition object." (`definitions["variableLibrary.VariableLibraryPublicDefinition"].description`)

Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].responses["200"].description`) 202 Accepted — "Request accepted. Update definition is in progress," (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers. 429 Too Many Requests — rate limit exceeded, with a `Retry-After` header. Other status codes carry the common error codes OperationNotSupportedForItem ("Operation not supported for requested item" (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].responses.default.description`)) and CorruptedPayload ("The provided payload is corrupted" (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition"]["post"].responses.default.description`)).

`UpdateVariableLibraryDefinitionRequest` object: `definition` (VariableLibraryPublicDefinition) — "VariableLibrary public definition object." (`definitions["variableLibrary.VariableLibraryPublicDefinition"].description`)

`VariableLibraryPublicDefinition` object fields: `format` (string) — "The format of the variable library definition. Supported format: `VariableLibraryV1`." (`definitions["variableLibrary.VariableLibraryPublicDefinition"].properties.format.description`) `parts` (VariableLibraryPublicDefinitionPart[]) — "A list of definition parts." (`definitions["variableLibrary.VariableLibraryPublicDefinition"].properties.parts.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/update-variable-library-definition

Overrides the definition for the specified variable library. This API supports long running operations (LRO).

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition`, with optional parameters: `?updateMetadata={updateMetadata}`.

`VariableLibraryPublicDefinitionPart` object fields: `path` (string), the location of this part within the VariableLibrary public definition; `payload` (string), the part's content; `payloadType` (`PayloadType`), the kind of payload, with the documented enum value `InlineBase64`, meaning inline Base64.

The example request is a `POST /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition` with the optional boolean `updateMetadata` query parameter set to `true` and a body whose required `definition.parts` array holds the parts `variables.json`, `settings.json`, `.platform` and a part under `valueSets/` for a value set, each with the required members `path` (string), `payload` (base64 string) and `payloadType` (string whose only allowed value is `InlineBase64`). The example responses are a 200 status with no body and a 202 status carrying `Location`, `x-ms-operation-id`, and `Retry-After` headers.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a definition was sent whose `.platform` part held another name and description. Without `updateMetadata`, the update was accepted and changed neither. With `updateMetadata` true, the same part changed both.
