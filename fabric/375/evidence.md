---
plane: Fabric
spotultra_id: "375"
operation_id: JobScheduler_UpdateItemSchedule
capability: fabric-items/job-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 375 — JobScheduler_UpdateItemSchedule

## Spec source

`tools/sources/authoring/fabric-items/actions/job-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "375"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/job-schedules.json` (spec record)

"Update an existing schedule for an item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["patch"].summary`)
Required Delegated Scopes: "Item.Execute.All and Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["patch"].description`).
Common error codes: "InsufficientPrivileges - The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["patch"].responses.default.description`), "ItemNotFound - Requested item id not found" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["patch"].responses.default.description`).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/update-item-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}`.
Request body (`UpdateScheduleRequest`): `enabled` (boolean, required) — whether the schedule is enabled; `configuration` (required) — the recurrence settings (Cron, Daily, Weekly, or Monthly); `executionData` (optional) — fixed static data defined by the item's job type.
Response 200 returns the updated `ItemSchedule` reflecting the new settings.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the schedule of a pipeline was changed to hold its values as a list of names, types and values. The change was accepted, and all five scheduled runs failed. A pipeline takes an object with one entry for each name; that form was sent only when a schedule was created (fabric/372), not here.

The schedule of a notebook was changed to hold such a list with the type `String`, and the scheduled run had the value. With the type `Text` or `string` the change was accepted and the run failed.

`ApplyChanges` is an allowed job type because fabric/370 to fabric/373 took it for a dataflow on 2026-12-28 (UTC). It was not tried on this operation. On that day two schedules of a copy job were changed with `Execute`.

On 2026-12-28 (UTC), in a development tenant, the schedule of a Spark job definition was changed twice. An update without `executionData` kept the settings the schedule had. One that sent `{"commandLineArguments": …}` stored it; no run was started from it.

## Operation note

What the note says about a notebook is recorded in the evidence of item definition 28. The types `Integer`, `Number` and `Boolean` were sent when a schedule was created (Fabric 372). What it says about a notebook in SQL was seen for schedules made with Fabric 372.
