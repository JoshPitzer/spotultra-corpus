---
plane: Fabric
spotultra_id: "516"
operation_id: LivySessions_ListLivySessions
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 516 — LivySessions_ListLivySessions

## Spec source

`tools/sources/authoring/notebook/actions/livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "516"` on the Fabric plane. This spec entry's `operationId` is `LivySessions_ListLivySessions`, its full path is `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions`, its only query parameter is `continuationToken` (optional), and it carries an `x-ms-pageable` extension with `nextLinkName: continuationUri`. Its 200 response schema is `spark_definitions.LivySessions`, a paginated wrapper around an array of `spark_definitions.LivySession`.

## Documentation sources

### `tools/sources/authoring/notebook/actions/livy-sessions.json` (spec record)

Permissions: the caller must have *read* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions"]["get"].description`)
Required Delegated Scopes: Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions"]["get"].description`)
Responses: `200 OK` returns `LivySessions` — "Returns a list of all livy sessions associated to an itemId." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions"]["get"].responses["200"].description`) `429 Too Many Requests` returns a `Retry-After` header. Other status codes return `ErrorResponse` with common error codes `SparkCoreItemNotFound` (notebook identifier does not exist) and `SparkCoreUnexpectedException`.

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/livy-sessions/list-livy-sessions

Returns a list of livy sessions from the specified item identifier. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions`, with an optional `continuationToken` query parameter to retrieve the next page of results.
URI parameters: `notebookId` (path, required, uuid) — the notebook ID; `workspaceId` (path, required, uuid) — the workspace identifier; `continuationToken` (query, optional, string).
The `LivySession` object returned per item includes `sparkApplicationId`, `state`, `livyId`, `origin`, `attemptNumber`, `maxNumberOfAttempts`, `livyName`, `submitter`, `item` (workspace/item reference), `itemName`, `itemType`, `jobType`, `submittedDateTime`, `startDateTime`, `endDateTime`, queued/running/total duration, `jobInstanceId`, `creatorItem`, `isHighConcurrency`, `cancellationReason`, `capacityId`, `operationName`, `runtimeVersion`. The page also lists driver and executor sizing fields and dynamic-allocation settings, which the service leaves out (see Service behaviour).
The documented request/response shape carries no `beta` query parameter and no filter query parameters (no `submittedDateTime`, `endDateTime`, `submitter.Id`, or `state` filters) — only `continuationToken`.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a notebook that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

On 2026-12-28 (UTC), in a development tenant, the list held none of `driverMemory`, `driverCores`, `executorMemory`, `executorCores` and `numExecutors`, nor the settings of dynamic allocation, for sessions of two notebooks on Spark. Fabric 517 returned the first five for the same sessions.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
