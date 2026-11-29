---
plane: Fabric
spotultra_id: "614"
operation_id: Items_UpdateSparkJobDefinitionDefinition
capability: spark/spark-job-definition/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the public definition — the executable content — of one specific, already-existing spark job definition. It replaces the item's file parts (such as the main script, library files, and `.platform` metadata) with the new `definition` supplied in the request body, in either `SparkJobDefinitionV1` or `SparkJobDefinitionV2` format. It is item-scoped to the single spark job definition identified by `sparkJobDefinitionId`. It acts on the item's definition content specifically, not its `displayName` or `description`, which are a separate resource.

The optional `updateMetadata` query parameter, when set to `true` and a `.platform` file is included in the supplied definition parts, also updates the item's metadata from that `.platform` file's contents. Updating the definition does not affect the item's sensitivity label. This API supports long-running operations: it may complete synchronously or be accepted for asynchronous processing.

## What it returns or changes

A synchronous success (200) returns no content. An asynchronous acceptance (202) returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for polling the operation's eventual result. The tenant-state change is a full replacement of the spark job definition's definition (its file parts) with the supplied content, and, when `updateMetadata=true` is passed with a `.platform` file present, an update to the item's metadata as well.

## Who can call it and at what scope

The change is scoped to the single spark job definition identified by `sparkJobDefinitionId` within the workspace identified by `workspaceId`. The caller must have *read and write* permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. Common errors: `OperationNotSupportedForItem` (the operation isn't supported for the requested item) and `CorruptedPayload` (the provided definition payload is corrupted). No other rate limits, preview flags, or plan restrictions are stated.
