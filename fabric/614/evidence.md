---
plane: Fabric
spotultra_id: "614"
operation_id: Items_UpdateSparkJobDefinitionDefinition
capability: spark/spark-job-definition/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition.json` — the operation located by `"x-spotultra-spotultra-id": "614"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition.json` (spec record)

Overrides the definition for the specified spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition"]["post"].description`)
Updating the spark job definition's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/items/update-spark-job-definition-definition

To update spark job definition with a public definition, refer to the SparkJobDefinitionV1 or SparkJobDefinitionV2 format articles.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition`, with an optional `updateMetadata` query parameter.
`updateMetadata`: when set to `true` and a `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body requires a `definition` (`SparkJobDefinitionPublicDefinition`) with a `parts` array of file parts (`path`, `payload`, `payloadType: InlineBase64`) in `SparkJobDefinitionV1` or `SparkJobDefinitionV2` format.
200 response indicates the request completed successfully with no content; 202 response indicates the update is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking via the long-running-operation result endpoint.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `OperationNotSupportedForItem` — operation not supported for the requested item; `CorruptedPayload` — the provided payload is corrupted.
