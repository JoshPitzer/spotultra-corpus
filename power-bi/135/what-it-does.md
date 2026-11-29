---
plane: PowerBI
spotultra_id: "135"
operation_id: Groups_GetGroup
capability: workspaces-folders/workspaces/get
method: GET
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 135 — Groups_GetGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the current details for one Power BI workspace (called a "group" in the API), identified by its workspace ID. It is a single-item lookup: given a workspace ID, it returns that workspace's properties as they stand right now. It does not list workspaces, search for one by name, or return anything about the reports, datasets, or dataflows inside it — except for the identifiers of the assigned storage and capacity.

The response describes the workspace's name, whether it is read-only, whether it is assigned to a dedicated capacity, and — when it is — which capacity. It also reports the workspace's dataflow storage account and, only for a single-group lookup like this one, the Log Analytics workspace assigned to it.

## What it returns or changes

On success, it returns a `Group` object with fields including: `id` (the workspace ID), `name` (the group name), `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `dataflowStorageId`, `defaultDatasetStorageFormat` (Small or Large, returned only when the workspace is on a dedicated capacity), and `logAnalyticsWorkspace` (returned only when retrieving a single group, as this operation does). This is a read: nothing about the workspace changes as a result of calling it. There are no optional request parameters beyond the required workspace ID in the path.

## Who can call it and at what scope

Results are scoped to the single workspace identified in the request — this operation does not expose tenant-wide data. It can be called by a user or, per the documentation, by a service principal profile in Power BI Embedded. It requires the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope.

## Limitations

User permissions for a workspace take time to propagate and may not be immediately reflected when this API is called; the Refresh User Permissions API call can be used to force an update. No rate limit, pagination behavior, or preview/beta flag is stated in the spec or documentation.
