---
plane: Fabric
spotultra_id: "607"
operation_id: Items_GetSparkJobDefinition
capability: spark/spark-job-definition/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 607 — Items_GetSparkJobDefinition

## Operation

GET `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the properties of one specific spark job definition, identified by its ID, within a specific workspace. It is item-scoped: it returns the details of exactly the one spark job definition named by `sparkJobDefinitionId`, not a list of items and not the item's underlying definition content (its file parts).

Both `workspaceId` and `sparkJobDefinitionId` are required path parameters; there are no optional query parameters.

## What it returns or changes

The response is a `SparkJobDefinition` object containing the item's `id`, `displayName`, `description`, `type` (`SparkJobDefinition`), `workspaceId`, and `properties.oneLakeRootPath` (the OneLake path to the item's root directory). When applicable, it also includes `sensitivityLabel`, `tags`, `defaultIdentity`, and `folderId`. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single spark job definition identified by `sparkJobDefinitionId` within the workspace identified by `workspaceId`. The caller must have *read* permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.Read.All or SparkJobDefinition.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error `ItemNotFound` is returned when the requested item does not exist. No other rate limits, preview flags, or plan restrictions are stated.
