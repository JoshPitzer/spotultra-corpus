---
plane: Fabric
spotultra_id: "371"
operation_id: JobScheduler_ListItemSchedules
capability: fabric-items/job-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 371 — JobScheduler_ListItemSchedules

## Spec source

`tools/sources/authoring/fabric-items/actions/job-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "371"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/job-schedules.json` (spec record)

"Get scheduling settings for one specific item. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["get"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All or Item.Read.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["get"].description`) or "Specific scope: *itemType*.ReadWrite.All or *itemType*.Read.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["get"].description`).
Common error codes: "InsufficientPrivileges - The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["get"].responses.default.description`) and "ItemNotFound - Requested item id not found" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules"]["get"].responses.default.description`).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/list-item-schedules

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules`, with an optional `continuationToken` query parameter for paging.
Response 200 returns `ItemSchedules`, an object whose `value` array holds each item's schedules (id, enabled, createdDateTime, configuration, owner), plus `continuationToken`/`continuationUri` for the next page.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a schedule of a dataflow made for `ApplyChanges` was listed under `ApplyChanges`. `Publish` was refused with 400 `InvalidJobType`.

On the same day, schedules of pipelines that pass values to their runs were listed without `executionData`. Fabric 374 returned it for the same schedule. The schedules of a copy job were listed under `Execute`; `DefaultJob` was refused with 400 `InvalidJobType`.
