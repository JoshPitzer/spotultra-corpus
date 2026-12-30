---
plane: Fabric
spotultra_id: "517"
operation_id: LivySessions_GetLivySession
capability: notebook/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 517 — LivySessions_GetLivySession

## Spec source

`tools/sources/authoring/notebook/actions/livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "517"` on the Fabric plane. This spec entry's `operationId` is `LivySessions_GetLivySession`, its full path is `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}`, and its 200 response schema is `spark_definitions.LivySession` (a single session object, not the paginated list wrapper).

## Documentation sources

### `tools/sources/authoring/notebook/actions/livy-sessions.json` (spec record)

Returns properties of the specified livy session. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}"]["get"].description`)
Required Delegated Scopes: Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}"]["get"].description`)
Responses: `200 OK` returns `LivySession` — "Returns a livy session by its id." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}"]["get"].responses["200"].description`) `429 Too Many Requests` returns a `Retry-After` header. Other status codes return `ErrorResponse` with common error codes `SparkCoreSessionNotFound` (Livy identifier does not exist) and `SparkCoreUnexpectedException`.

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/livy-sessions/get-livy-session

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}`.
URI parameters: `livyId` (path, required, string) — the session identifier; `notebookId` (path, required, uuid) — the notebook ID; `workspaceId` (path, required, uuid) — the workspace identifier. There are no query parameters.
The returned `LivySession` object includes `sparkApplicationId`, `state`, `livyId`, `origin`, `attemptNumber`, `maxNumberOfAttempts`, `livyName`, `submitter`, `item`, `itemName`, `itemType`, `jobType`, `submittedDateTime`, `startDateTime`, `endDateTime`, queued/running/total duration, `jobInstanceId`, `creatorItem`, `isHighConcurrency`, `cancellationReason`, `capacityId`, `operationName`, `runtimeVersion`, and the driver/executor resource-sizing fields — the same shape as one item in the list operation's `value` array, returned directly rather than wrapped in a paginated list.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, Fabric 516 returned the `state` `Not Started`, with a space, for a session that waited for its start, where the specification writes `NotStarted`. This operation returns the same record. It was not read while a session waited.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+item.variableReference]`
- `response.variants[200].members[+creatorItem.variableReference]`

## Operation note

What the note says about the driver log is recorded in the evidence card of Fabric 929.
