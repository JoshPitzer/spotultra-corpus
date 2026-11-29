---
plane: PowerBI
spotultra_id: "110"
operation_id: Datasets_GetRefreshHistory
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 110 — Datasets_GetRefreshHistory

## Operation

GET `/v1.0/myorg/datasets/{datasetId}/refreshes` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the history of past refresh attempts for a specific dataset that lives in the caller's own "My Workspace". Rather than the recurring schedule configuration, this is a log of refreshes that have already happened (or are currently in progress), each recorded as one entry.

The dataset it targets is one in the caller's own "My Workspace" rather than a group workspace, because the request path addresses the dataset directly with no `groups/{groupId}` segment.

Each history entry records how the refresh was triggered — by a schedule, interactively through the portal, via an API call, via the XMLA endpoint, via the enhanced refresh API, or with automatic aggregations training — along with when it started and ended and whether it succeeded, failed, or is still unresolved. A failed entry's `serviceExceptionJson` carries the error code. Entries can also include a breakdown of individual refresh attempts, since Power BI automatically retries a failed refresh.

## What it returns or changes

The response is a `Refreshes` object (an OData wrapper) whose `value` array holds `Refresh` entries, each with `refreshType`, `startTime`, `endTime` (may be empty if still in progress), `status` (Unknown, Completed, Failed, or Disabled), `requestId`, `serviceExceptionJson`, and `refreshAttempts` (each attempt's own start/end time, execution metrics, and type — Data or Query). The optional `$top` query parameter caps how many entries come back; without it, the default is the last available 60. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to a single dataset that lives in the caller's own "My Workspace" — not to a dataset in a specific group/workspace, and not a tenant-wide listing. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All.

## Limitations

OneDrive refresh history isn't returned. Between 20 and 60 history entries are retained per dataset: the most recent 60 are kept if all are less than 3 days old, and entries older than 3 days are deleted once there are more than 20 entries.
