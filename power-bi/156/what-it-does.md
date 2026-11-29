---
plane: PowerBI
spotultra_id: "156"
operation_id: Dataflows_RefreshDataflow
capability: dataflows/refresh-dataflow/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 156 — Dataflows_RefreshDataflow

## Operation

POST `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation triggers an immediate, one-time refresh of a specified dataflow, re-running its queries against their sources and reloading the resulting data now. It is distinct from configuring a recurring schedule: calling it starts a refresh right away rather than changing when future automatic refreshes will occur. The refresh's completion or failure can optionally trigger an email notification.

## What it returns or changes

This is a write: it starts a refresh transaction for the dataflow, which updates the dataflow's data once the refresh completes. The request body's `notifyOption` controls what email notification is sent — `MailOnFailure` sends a notification only if the refresh fails, and `NoNotification` sends none; `MailOnCompletion` is listed among the notify options but the documentation states it "isn't supported" for this call. The optional `processType` query parameter selects the refresh process to use, either `default` or `processFull`. A successful call returns 200 OK with no response body; the refresh itself proceeds as a transaction that can later be tracked or, if needed, canceled.

## Who can call it and at what scope

Effects are scoped to the single dataflow identified by `groupId` and `dataflowId`, not tenant-wide. It requires the `Dataflow.ReadWrite.All` delegated scope, and can be called by a user or by a service principal profile (as used in Power BI Embedded).

## Limitations

Only `MailOnFailure` and `NoNotification` are supported notification options for this call; `MailOnCompletion` is not supported even though it appears in the shared notify-option enumeration. No rate limit, pagination behavior, or preview/beta flag is stated in the spec or documentation.
