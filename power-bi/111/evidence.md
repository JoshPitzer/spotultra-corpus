---
plane: PowerBI
spotultra_id: "111"
operation_id: Datasets_RefreshDataset
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 111 — Datasets_RefreshDataset

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "111"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/refresh-dataset

Triggers a refresh for the specified dataset from My workspace. An enhanced refresh is triggered only if a request payload other than `notifyOption` is set.
Limitations: for Shared capacities, a maximum of eight requests per day, including refreshes executed by using scheduled refresh, can be initiated. For Shared capacities, only `notifyOption` can be specified in the request body. Enhanced refresh is not supported for shared capacities. For enhanced refresh, `notifyOption` is not required and must be excluded from the request body; however, one or more parameters other than `notifyOption` are required. For Premium capacities, the maximum requests per day is only limited by the available resources in the capacity; if overloaded, refreshes are throttled until load reduces, and the refresh fails if throttling exceeds 1 hour.
Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/refreshes`.
URI parameter: `datasetId` (path, required, string) — the dataset ID.
Request body (`DatasetRefreshRequest`, optional): `notifyOption` (NoNotification, MailOnFailure, MailOnCompletion — not applicable to enhanced refreshes or service-principal calls), `type` (Full, ClearValues, Calculate, DataOnly, Automatic, Defragment), `commitMode` (Transactional, PartialBatch), `maxParallelism`, `retryCount`, `objects` (array of table/partition targets), `applyRefreshPolicy`, `effectiveDate`, `timeout` (pattern `hh:mm:ss`; total duration including retries cannot exceed 24 hours).
Response: 202 Accepted, with headers `x-ms-request-id` (the `refreshId`, returned only if a payload other than `notifyOption` is set) and `Location` (the full URI for getting refresh execution details or cancelling refresh, same condition).

## Cancelled enhanced refresh

Independent live verification on a separate disposable one-row import model found HTTP 200 execution details with `status: Cancelled`, `extendedStatus: Cancelled`, and an end time after cancelling the newly started job. The refreshed source status enum includes this observed terminal value. The producer and pending-read lifecycle classify `Cancelled` as a terminal failure, while retaining `Completed` as success and `Disabled` and `Unknown` as undecided.

## Standard refresh

On 2026-12-27, in a development tenant, two refreshes sent with no body were each answered 202 with neither `x-ms-request-id` nor `Location`, but with a `RequestId` header, which Microsoft's reference does not list. It was the `requestId` of the refresh's own history entry, and the execution details read (power-bi/113) answered for it. The model was in a workspace and was addressed by its ID alone; one in My workspace was not tried.
