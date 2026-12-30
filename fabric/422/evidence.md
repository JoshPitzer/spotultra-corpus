---
plane: Fabric
spotultra_id: "422"
operation_id: LivySessions_GetLivySession
capability: lakehouse/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 422 — LivySessions_GetLivySession

## Spec source

`tools/sources/authoring/lakehouse/actions/livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "422"` on the Fabric plane.

Note: the spec's own `description` field for this operation names "spark job definition" permissions and scopes (`SparkJobDefinition.Read.All` etc.), which does not match this operation's actual path or item type — it is Lakehouse-scoped. The content below uses the Lakehouse-scoped wording, matching the live Microsoft documentation page and this operation's real path (`/lakehouses/{lakehouseId}/livySessions/{livyId}`), not the spec's mislabeled text.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/livy-sessions.json` (spec record)

Returns properties of the specified livy session. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}"]["get"].summary`)
Permissions: the caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}"]["get"].description`)
Required Delegated Scopes: Lakehouse.Read.All or Lakehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/livy-sessions/get-livy-session

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}`.
URI parameters: `workspaceId` (path, required, uuid), `lakehouseId` (path, required, uuid), `livyId` (path, required, string — the session identifier).
Responses: 200 OK returns a `LivySession` by its ID, with the same fields as the list operation's entries: `sparkApplicationId`, `state`, `livyId`, `origin`, `attemptNumber`, `maxNumberOfAttempts`, `livyName`, `submitter`, `item`, `itemName`, `itemType`, `jobType`, `submittedDateTime`, `startDateTime`, `endDateTime`, `queuedDuration`, `runningDuration`, `totalDuration`, `jobInstanceId`, `creatorItem`, `isHighConcurrency`, `cancellationReason`, `capacityId`, `operationName`, `consumerId`, `runtimeVersion`, `livySessionItemResourceUri`, `driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, `isDynamicAllocationEnabled`, `dynamicAllocationMaxExecutors`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `SparkCoreSessionNotFound` — Livy identifier does not exist; `SparkCoreUnexpectedException` — unhandled exception occurred.
The 200 response is a single `LivySession` object with full job, submitter, timing, and driver/executor resource fields, including the optional string `cancellationReason`.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a table maintenance that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+item.variableReference]`
- `response.variants[200].members[+creatorItem.variableReference]`

## Operation note

What the note says about the driver log is recorded in the evidence card of Fabric 931.
