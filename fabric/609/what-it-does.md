---
plane: Fabric
spotultra_id: "609"
operation_id: Items_GetSparkJobDefinitionDefinition
capability: spark/spark-job-definition/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 609 — Items_GetSparkJobDefinitionDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition — the actual executable content — of one specific, already-existing spark job definition: its file parts, such as the main script, library files, and the `.platform` metadata file. It is item-scoped to the single spark job definition identified by `sparkJobDefinitionId`. Although it is invoked with an HTTP POST, it reads and returns content rather than changing anything; it does not modify the item.

The optional `format` query parameter selects between `SparkJobDefinitionV1` (which does not support Main/Libs file parts) and `SparkJobDefinitionV2` (which does). The sensitivity label applied to the item is not included as part of the returned definition. This API supports long-running operations: it may complete synchronously or be accepted for asynchronous processing.

## What it returns or changes

The response is a `SparkJobDefinitionDefinitionResponse` containing a `definition` object with a `parts` array. Each part has a `path` (its file path within the definition), a base64-encoded `payload`, and a `payloadType` of `InlineBase64`. On asynchronous acceptance (202), `Location`, `x-ms-operation-id`, and `Retry-After` headers are returned for polling the long-running operation's eventual result (in which case the `format` field is omitted from the final payload). No tenant state is changed by this operation.

## Who can call it and at what scope

The result is scoped to the single spark job definition identified by `sparkJobDefinitionId` within the workspace identified by `workspaceId`. The caller must have *read and write* permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is blocked for a spark job definition that carries an encrypted sensitivity label. A 429 response includes a `Retry-After` header. The common error `OperationNotSupportedForItem` is returned when the operation is not supported for the requested item.
