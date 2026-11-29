---
plane: Fabric
spotultra_id: "595"
operation_id: LivySessions_ListLivySessions
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 595 — LivySessions_ListLivySessions

## Operation

GET `/v1/workspaces/{workspaceId}/spark/livySessions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Livy sessions across an entire workspace — every Spark session or batch job run from any Spark-capable item in that workspace, not just from one specific item. The cited documentation's own sample response shows sessions whose underlying item is a Notebook, a Lakehouse, and a Spark Job Definition all returned together, confirming the listing spans the whole workspace rather than being scoped to a single item.

Each returned session record identifies which item it came from (via an item reference and item type), what kind of job it was (session or batch), its current state, and its timing.

## What it returns or changes

The response is a `LivySessions` object containing a `value` array of `LivySession` records, plus `continuationToken` and `continuationUri` for paging. Each `LivySession` includes fields such as `livyId`, `livyName`, `state`, `item` (the source item's workspace and item ID), `itemName`, `itemType` (`Lakehouse`, `SparkJobDefinition`, or `Notebook`), `jobType`, `submitter`, `sparkApplicationId`, `capacityId`, `submittedDateTime`, `startDateTime`, `endDateTime`, and duration fields (`queuedDuration`, `runningDuration`, `totalDuration`). The optional `continuationToken` query parameter retrieves the next page.

## Who can call it and at what scope

Results are scoped to the entire workspace named in the path, not to a single item within it. The caller must have viewer or higher workspace role, with required delegated scopes of Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports pagination. The common error `UnknownError` indicates an error occurred. A 429 response includes a `Retry-After` header.
