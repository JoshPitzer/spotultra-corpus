---
plane: PowerBI
spotultra_id: "155"
operation_id: Dataflows_UpdateRefreshSchedule
capability: dataflows/refresh-dataflow/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 155 — Dataflows_UpdateRefreshSchedule

## Spec source

`tools/sources/authoring/dataflows/actions/refresh-dataflow.json` — the operation located by `"x-spotultra-spotultra-id": "155"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/refresh-dataflow.json` (spec record)

"Creates or updates the refresh schedule for a specified dataflow." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule"]["patch"].summary`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule"]["patch"].description`)
Required Scope: "Dataflow.ReadWrite.All" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule"]["patch"].description`)
`groupId` (path, required, uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule"]["patch"].parameters[0].description`) `dataflowId` (path, required, uuid): "The dataflow ID." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule"]["patch"].parameters[1].description`)
Request body: a `RefreshScheduleRequest` with a required `value` field, a `RefreshSchedule` object with `days` (the days on which to execute the refresh: Monday–Sunday), `times` (the times of day to execute the refresh, `hh:mm`), `enabled` (whether the refresh is enabled), `localTimeZoneId` (the time zone ID to use), and `notifyOption` (`NoNotification` or `MailOnFailure`; "Service principals only support the `NoNotification` value" (`definitions["RefreshSchedule"].properties.notifyOption.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/update-refresh-schedule

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule`.
Responses: 200 OK.
Three examples are given (setting a schedule, disabling it through `enabled`, and updating its `times`), each a body whose required `value` object carries optional `days` (array of day-name enum strings), `times` (string array), `enabled` (boolean), `localTimeZoneId` (string) and `notifyOption` (enum string), and each returning a 200 status.

## Service behaviour — the time zone on first creation

When the dataflow has no refresh schedule yet, this PATCH creates one, and the service then
requires `localTimeZoneId`: a body that carries `value.days`, `value.enabled` and
`value.notifyOption` but no `value.localTimeZoneId` is refused with HTTP 400, message `Refresh
schedule time zone id is not valid`.

The Microsoft page named above documents this operation as "Creates or updates the refresh
schedule for a specified dataflow" and lists `localTimeZoneId` — "the time zone ID to use" — among
the `RefreshSchedule` members of the request body. That page states no create-time requirement for
the member and does not mark it required. **The create-time requirement is the service's
behaviour, not a Microsoft statement.**

It is established for first creation only. Nothing shows that an update to an existing schedule
must resend the member, so the operation contract's requiredness for `localTimeZoneId` is as
captured and the value instruction keeps the current ID on an update. The claim is bounded to this
operation.
