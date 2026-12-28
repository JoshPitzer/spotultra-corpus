---
plane: Fabric
spotultra_id: "373"
operation_id: JobScheduler_DeleteItemSchedule
capability: fabric-items/job-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 373 — JobScheduler_DeleteItemSchedule

## Spec source

`tools/sources/authoring/fabric-items/actions/job-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "373"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/job-schedules.json` (spec record)

"Delete an existing schedule for an item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["delete"].summary`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["delete"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["delete"].description`).
Response 200: "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["delete"].responses["200"].description`) with no response body.
Common error codes: "InsufficientPrivileges - The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["delete"].responses.default.description`), "ItemNotFound - Requested item ID not found" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}"]["delete"].responses.default.description`).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/delete-item-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}`.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a schedule of a dataflow made for `ApplyChanges` was deleted under `ApplyChanges`.
