---
plane: Fabric
spotultra_id: "374"
operation_id: JobScheduler_GetItemSchedule
capability: fabric-items/job-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 374 — JobScheduler_GetItemSchedule

## Spec source

`tools/sources/authoring/fabric-items/actions/job-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "374"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/job-schedules.json` (spec record)

"Get an existing schedule for an item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["get"].summary`)
Required Delegated Scopes: "Generic scope: Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["get"].description`) or "Specific scope: *itemType*.Read.All or *itemType*.ReadWrite.All (for example: Notebook.Read.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["get"].description`).
Common error codes: "InsufficientPrivileges - The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["get"].responses.default.description`), "ItemNotFound - Requested item id not found" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["get"].responses.default.description`).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/get-item-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}`.
Response 200 returns the `ItemSchedule` object: `id`, `enabled`, `createdDateTime`, `configuration` (recurrence details), optional `executionData`, and `owner`.

## Service behaviour

`ApplyChanges` is an allowed job type because fabric/370 to fabric/373 took it for a dataflow on 2026-12-28 (UTC). It was not tried on this operation.
