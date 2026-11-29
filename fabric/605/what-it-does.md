---
plane: Fabric
spotultra_id: "605"
operation_id: Items_CreateSparkJobDefinition
capability: spark/spark-job-definition/create
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 605 — Items_CreateSparkJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/sparkJobDefinitions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new spark job definition item in a specified Fabric workspace. A spark job definition packages an executable Spark job (main file, libraries, and configuration) so it can be run on demand or scheduled without redefining the job each time.

At minimum a `displayName` is required; a `description`, a `folderId` to place the item somewhere other than the workspace root, a public `definition` (the file parts that make up the job, in `SparkJobDefinitionV1` or `SparkJobDefinitionV2` format), and `sensitivityLabelSettings` may also be supplied. This API is a long-running operation: creation can complete synchronously or be accepted for asynchronous provisioning, depending on the payload.

## What it returns or changes

On synchronous success (201), the response is the newly created `SparkJobDefinition`, including its generated `id`, `workspaceId`, `displayName`, `description`, `type`, and (once available) `properties.oneLakeRootPath`. On asynchronous acceptance (202), the response carries `Location`, `x-ms-operation-id`, and `Retry-After` headers used to poll for the operation's eventual result. The change made to tenant state is the addition of one new spark job definition item to the target workspace.

## Who can call it and at what scope

The new item is created within, and scoped to, the single workspace identified by `workspaceId`. The caller must have a *contributor* workspace role. The required delegated scopes are SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The workspace must be on a supported Fabric capacity to create a spark job definition. A 429 response includes a `Retry-After` header. Common errors: `InvalidItemType` (invalid item type), `ItemDisplayNameAlreadyInUse` (the display name is already used in the workspace), `CorruptedPayload` (the provided definition payload is corrupted), and `WorkspaceItemsLimitExceeded` (the workspace item limit has been reached).
