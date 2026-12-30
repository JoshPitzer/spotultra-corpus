---
plane: Fabric
spotultra_id: "372"
operation_id: JobScheduler_CreateItemSchedule
capability: fabric-items/job-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 372 — JobScheduler_CreateItemSchedule

## Spec source

`tools/sources/authoring/fabric-items/actions/job-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "372"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/job-schedules.json` (spec record)

"Create a new schedule for an item. An item can create maximum 20 schedulers." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["post"].summary`)
Required Delegated Scopes: "Item.Execute.All and Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["post"].description`).
Common error codes: "InsufficientPrivileges - The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["post"].responses.default.description`), "ItemNotFound - Requested item id not found" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["post"].responses.default.description`), "ScheduleExceedsLimit - The number of created schedules for the item exceeds the limit" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["post"].responses.default.description`).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/create-item-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules`.
Request body (`CreateScheduleRequest`): `enabled` (boolean, required) — whether the schedule is enabled; `configuration` (required) — the recurrence settings (Cron, Daily, Weekly, or Monthly, each with start/end time and time zone); `executionData` (optional) — fixed static data defined by the item's job type.
Response 201 returns the created `ItemSchedule` and a `Location` header pointing to the new schedule's URL.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, two pipeline schedules were created with `localTimeZoneId` `Eastern Standard Time`, one with its window written in UTC and one in local time, both with a `Z`. Only the second ran, and it stopped at its end. The replies gave both back without the `Z`.

The second passed its `executionData` `{"parameters": {…}}` to each run; parameters it left out had their defaults.

A notebook takes a list there. Schedules created with `{"parameters": [{"name": …, "type": …, "value": …}]}` and the type `Integer`, `Number` or `Boolean` gave each scheduled run its value; with `Int`, `Float` or `Bool` the runs failed. An object with one entry for each name was accepted for a notebook, and the scheduled run failed. The types for text were sent when a schedule was changed (fabric/375).

On 2026-12-28 (UTC), in a development tenant, a disabled schedule for `ApplyChanges` was created for a dataflow. Two schedules of a copy job were created with `Execute`.

On 2026-12-28 (UTC), in a development tenant, schedules of Spark job definitions were created with the job type `sparkjob`. `DefaultJob` was refused with 400 `InvalidJobType`.

Two of them held `{"commandLineArguments": …}` as `executionData`, and their runs used these arguments and the job's own other settings. No other setting was tried.

A schedule of the type `Cron` with ten minutes from 05:30 to 06:00 started runs at 05:30, 05:40, 05:50 and 06:00. One from 05:24 to 05:33 started one, at 05:24. Both starts were in the future, and the time zone was UTC.

## Operation note

What the note says about a notebook is recorded in the evidence of item definition 28. The type `String` was sent when a schedule was changed (Fabric 375). What it says about a notebook in SQL was seen for schedules made with this operation.
