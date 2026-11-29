---
plane: PowerBI
spotultra_id: "155"
operation_id: Dataflows_UpdateRefreshSchedule
capability: dataflows/refresh-dataflow/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 155 — Dataflows_UpdateRefreshSchedule

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates or updates the recurring refresh schedule for a specified dataflow — the days of the week and times of day the dataflow refreshes automatically. It does not trigger a refresh itself; it only sets or changes when future automatic refreshes happen. Supplying a full `RefreshSchedule` value replaces the dataflow's existing schedule with the one provided: the days to run on, the times of day to run at, whether the schedule is enabled, the local time zone to interpret those times in, and what notification to send on completion.

Setting `enabled` to false, with an empty `times` array, disables the recurring schedule without deleting the ability to re-enable it later with new values.

## What it returns or changes

This is a write: it creates or overwrites the dataflow's refresh schedule. The `days` array controls which days of the week the refresh runs. The `times` array controls the times of day (in `hh:mm` format, minutes limited to `00` or `30`) it runs on those days. `enabled` turns the schedule on or off. `localTimeZoneId` sets the time zone the schedule's times are interpreted in. `notifyOption` sets the mail notification behavior on schedule termination — `NoNotification` or `MailOnFailure`; service principals are restricted to `NoNotification`. A successful call returns 200 OK with no response body.

## Who can call it and at what scope

Effects are scoped to the single dataflow identified by `groupId` and `dataflowId`, not tenant-wide. It requires the `Dataflow.ReadWrite.All` delegated scope, and can be called by a user or by a service principal profile (as used in Power BI Embedded).

## Limitations

Service principals only support the `NoNotification` value for `notifyOption`; `MailOnFailure` requires a user identity. No rate limit, pagination behavior, or preview/beta flag is stated in the spec or documentation.
