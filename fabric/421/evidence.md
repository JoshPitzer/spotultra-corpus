---
plane: Fabric
spotultra_id: "421"
operation_id: LivySessions_ListLivySessions
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 421 — LivySessions_ListLivySessions

## Spec source

`tools/sources/authoring/lakehouse/actions/livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "421"` on the Fabric plane.

Note: the spec's own `description` field for this operation names "spark job definition" permissions and scopes (`SparkJobDefinition.Read.All` etc.), which does not match this operation's actual path or item type — it is Lakehouse-scoped. The content below uses the Lakehouse-scoped wording, matching the live Microsoft documentation page and this operation's real path (`/lakehouses/{lakehouseId}/livySessions`), not the spec's mislabeled text.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/livy-sessions.json` (spec record)

Permissions: the caller must have *read* permissions for the lakehouse. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions"]["get"].description`)
Required Delegated Scopes: Lakehouse.Read.All or Lakehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/livy-sessions/list-livy-sessions

Returns a list of livy sessions from the specified item identifier. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions`, with an optional `continuationToken` query parameter to retrieve the next page of results.
Response (`LivySessions`) contains `continuationToken`, `continuationUri`, and a `value` array of `LivySession` objects.
Each `LivySession` includes `sparkApplicationId`, `state`, `livyId`, `origin`, `attemptNumber`, `maxNumberOfAttempts`, `livyName`, `submitter`, `item`, `itemName`, `itemType`, `jobType`, `submittedDateTime`, `startDateTime`, `endDateTime`, `queuedDuration`, `runningDuration`, `totalDuration`, `jobInstanceId`, `creatorItem`, `isHighConcurrency`, `cancellationReason`, `capacityId`, `operationName`, `consumerId`, `runtimeVersion`, `livySessionItemResourceUri`, `driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, `isDynamicAllocationEnabled`, and `dynamicAllocationMaxExecutors`.
`state` values: `InProgress`, `Cancelled`, `NotStarted`, `Succeeded`, `Failed`, `Unknown`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `SparkCoreItemNotFound` — Lakehouse identifier does not exist; `SparkCoreUnexpectedException` — unhandled exception occurred.
The 200 response's always-present `value` array holds `LivySession` objects with full job, submitter, timing, and driver/executor resource details, alongside optional string `continuationToken` and `continuationUri`.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a table maintenance that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
