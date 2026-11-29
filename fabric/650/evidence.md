---
plane: Fabric
spotultra_id: "650"
operation_id: Items_GetVariableLibraryDefinition
capability: variable-libraries/variable-library/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 650 — Items_GetVariableLibraryDefinition

## Spec source

`tools/sources/authoring/variable-libraries/actions/variable-library.json` — the operation located by `"x-spotultra-spotultra-id": "650"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/variable-libraries/actions/variable-library.json` (spec record)

When you get a VariableLibrary's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].description`)

Permissions: The caller must have *read and write* permissions for the variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].description`)

Required Delegated Scopes: VariableLibrary.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].description`)

URI parameters: `variableLibraryId` (path, string uuid, required) — "The VariableLibrary ID." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].parameters[1].description`) `workspaceId` (path, string uuid, required) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].parameters[0].description`) `format` (query, string, optional) — "The format of the VariableLibrary public definition." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].parameters[2].description`)

Responses: 200 OK returns a `VariableLibraryDefinitionResponse` — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].responses["200"].description`) 202 Accepted — "Request accepted. Retrieving the definition is in progress," (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers. 429 Too Many Requests — rate limit exceeded, with a `Retry-After` header. Other status codes carry the common error code OperationNotSupportedForItem ("Operation not supported for requested item" (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition"]["post"].responses.default.description`)).

`VariableLibraryDefinitionResponse` object: `definition` (VariableLibraryPublicDefinition) — "VariableLibrary public definition object." (`definitions["variableLibrary.VariableLibraryPublicDefinition"].description`)

`VariableLibraryPublicDefinition` object fields: `format` (string) — "The format of the variable library definition. Supported format: `VariableLibraryV1`." (`definitions["variableLibrary.VariableLibraryPublicDefinition"].properties.format.description`) `parts` (VariableLibraryPublicDefinitionPart[]) — "A list of definition parts." (`definitions["variableLibrary.VariableLibraryPublicDefinition"].properties.parts.description`)

`VariableLibraryPublicDefinitionPart` `path`: "The VariableLibrary public definition part path." (`definitions["variableLibrary.VariableLibraryPublicDefinitionPart"].properties.path.description`)

`VariableLibraryPublicDefinitionPart` `payload`: "The VariableLibrary public definition part payload." (`definitions["variableLibrary.VariableLibraryPublicDefinitionPart"].properties.payload.description`)

`PayloadType` value `InlineBase64`: "Inline Base 64" (`definitions["common.PayloadType"]["x-ms-enum"].values[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/get-variable-library-definition

Returns the specified variable library public definition. This API supports long running operations (LRO).

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition`, with optional parameters: `?format={format}`.

`VariableLibraryPublicDefinitionPart` object fields: `path` (string), the part's path; `payload` (string), the part's payload; `payloadType` (PayloadType), which identifies the type of the part's payload; its documented enum value is `InlineBase64`.

In the 200 example, the response's `definition.parts` array holds the parts `variables.json`, `settings.json`, `.platform` and a part under `valueSets/` for a value set, each with a base64 `payload` and a `payloadType` of `InlineBase64`. The 202 example carries the `Location`, `x-ms-operation-id` and `Retry-After` headers.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
