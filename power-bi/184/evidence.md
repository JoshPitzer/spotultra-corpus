---
plane: PowerBI
spotultra_id: "184"
operation_id: Datasets_RefreshDatasetInGroup
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 184 — Datasets_RefreshDatasetInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "184"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/refresh-dataset-in-group

Triggers a refresh for the specified dataset from the specified workspace. An enhanced refresh is triggered only if a request payload other than `notifyOption` is set.
Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Limitations: for Shared capacities, a maximum of eight requests per day, including refreshes executed by using scheduled refresh, can be initiated. For Shared capacities, only `notifyOption` can be specified in the request body. Enhanced refresh is not supported for shared capacities. For enhanced refresh, `notifyOption` is not required and must be excluded from the request body; however, one or more parameters other than `notifyOption` are required. For Premium capacities, the maximum requests per day is only limited by the available resources in the capacity; if overloaded, refreshes are throttled until load reduces, and the refresh fails if throttling exceeds 1 hour.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes`.
URI parameters: `groupId` (path, required, string, uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
Request body (`DatasetRefreshRequest`, optional): same fields as the My-Workspace variant — `notifyOption`, `type`, `commitMode`, `maxParallelism`, `retryCount`, `objects`, `applyRefreshPolicy`, `effectiveDate`, `timeout`.
Response: 202 Accepted, with headers `x-ms-request-id` (the `refreshId`) and `Location` (the full URI for getting refresh execution details in group or cancelling refresh in group), returned only if a payload other than `notifyOption` is set.

## Cancelled enhanced refresh

Independent live verification on a separate disposable one-row import model found HTTP 200 execution details with `status: Cancelled`, `extendedStatus: Cancelled`, and an end time after cancelling the newly started job. The refreshed source status enum includes this observed terminal value. The producer and pending-read lifecycle classify `Cancelled` as a terminal failure, while retaining `Completed` as success and `Disabled` and `Unknown` as undecided.

## Standard refresh

On 2026-12-27, in a development tenant, a refresh sent with no body and one sent with `notifyOption` alone were each answered 202 with neither `x-ms-request-id` nor `Location`. The refresh history (power-bi/183) listed both with a `requestId`, and the execution details read (power-bi/186) answered for each of those IDs. The `202` also carried a `RequestId` header, which Microsoft's reference does not list. In 22 standard refreshes sent the same day it was the `requestId` of the refresh's own history entry each time, on import and Direct Lake models and for a refresh that failed and one that was cancelled. In two enhanced refreshes it equalled `x-ms-request-id`. A start refused with 400 because a refresh was already running carried a `RequestId` too, which named no refresh.
