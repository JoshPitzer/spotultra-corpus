---
plane: Fabric
spotultra_id: "608"
operation_id: Items_UpdateSparkJobDefinition
capability: spark/spark-job-definition/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 608 — Items_UpdateSparkJobDefinition

## Operation

PATCH `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the item-level metadata of one specific, already-existing spark job definition: its `displayName` and/or its `description`. It is item-scoped, acting on exactly the spark job definition identified by `sparkJobDefinitionId` within the workspace identified by `workspaceId`. It does not touch the spark job definition's underlying definition content (its file parts) — that is a separate resource covered by a different operation.

Both fields in the request body are optional; only the fields supplied are changed. `displayName` must follow the naming rules for the item type, and `description` has a maximum length of 256 characters.

## What it returns or changes

The response is the updated `SparkJobDefinition` object, reflecting the new `displayName` and/or `description` alongside the item's other properties (`id`, `type`, `workspaceId`, `properties.oneLakeRootPath`, and any `sensitivityLabel`, `tags`, or `defaultIdentity`). The tenant-state change is limited to the metadata fields supplied in the request; the item's definition content and ID are unaffected.

## Who can call it and at what scope

The change is scoped to the single spark job definition identified by `sparkJobDefinitionId`. The caller must have *read and write* permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. Common errors: `ItemNotFound` (the requested item was not found) and `InvalidRequest` (the update request itself is invalid, for example an out-of-bounds description length or invalid display name). No other rate limits, preview flags, or plan restrictions are stated.
