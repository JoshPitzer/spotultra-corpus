---
plane: Fabric
spotultra_id: "609"
operation_id: Items_GetSparkJobDefinitionDefinition
capability: spark/spark-job-definition/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 609 — Items_GetSparkJobDefinitionDefinition

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition.json` — the operation located by `"x-spotultra-spotultra-id": "609"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition.json` (spec record)

Returns the specified spark job definition public definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition"]["post"].description`)
When you get a spark job definition's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition"]["post"].description`)
Required Delegated Scopes: SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition"]["post"].description`)
Limitations: this API is blocked for a spark job definition with an encrypted sensitivity label. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/items/get-spark-job-definition-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition`, with an optional `format` query parameter (`SparkJobDefinitionV1` or `SparkJobDefinitionV2`).
200 response returns a `SparkJobDefinitionDefinitionResponse` containing a `definition` with a `parts` array (each part has `path`, `payload`, and `payloadType: InlineBase64`).
202 response indicates retrieval is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking via the long-running-operation result endpoint; the `format` field is not included in that eventual response payload.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `OperationNotSupportedForItem` — operation not supported for the requested item.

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

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a read without `format` of a job with a script and two libraries returned neither the script nor the libraries. With `SparkJobDefinitionV2` it returned all three.
