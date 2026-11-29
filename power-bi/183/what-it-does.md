---
plane: PowerBI
spotultra_id: "183"
operation_id: Datasets_GetRefreshHistoryInGroup
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 183 — Datasets_GetRefreshHistoryInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the history of past refresh attempts for a specific dataset that lives in a named group workspace. Rather than a recurring schedule configuration, this is a log of refreshes that have already happened (or are currently in progress), each recorded as one entry.

The request path addresses the workspace explicitly through `groupId` before the dataset id, so it targets a dataset in a specific, named group/workspace — not the caller's own "My Workspace".

Each history entry records how the refresh was triggered — by a schedule, interactively, via an API call, via the XMLA endpoint, via the enhanced refresh API, or with automatic aggregations training — along with when it started and ended and whether it succeeded, failed, or is still unresolved, plus a breakdown of individual retry attempts.

## What it returns or changes

The response is a `Refreshes` object (an OData wrapper) whose `value` array holds `Refresh` entries, each with `refreshType`, `startTime`, `endTime`, `status` (Unknown, Completed, Failed, or Disabled), `requestId`, `serviceExceptionJson`, and `refreshAttempts`. The optional `$top` query parameter caps how many entries come back; without it, the default is the last available 60. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to a single dataset that lives in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace", and not a tenant-wide listing. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All, and the documentation for this group-scoped call additionally states the caller must have Write permissions on the dataset — a requirement not stated on the corresponding My-Workspace read. This call can also be made by a service principal profile.

## Limitations

OneDrive refresh history isn't returned. The caller must have Write permissions on the dataset.
