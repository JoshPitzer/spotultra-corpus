---
plane: PowerBI
spotultra_id: "138"
operation_id: Groups_AssignToDataflowStorage
capability: workspaces-folders/dataflow-storage-assignment/assign-dataflow-storage
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToDataflowStorage
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 138 — Groups_AssignToDataflowStorage

## Spec source

`tools/sources/authoring/workspaces-folders/actions/dataflow-storage-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "138"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/dataflow-storage-assignment.json` (spec record)

Summary: "Assigns the specified workspace to the specified dataflow storage account." (`paths["/v1.0/myorg/groups/{groupId}/AssignToDataflowStorage"]["post"].summary`)
Description: "To perform this operation, the user must be an admin on the specified workspace and the Power BI dataflow storage account must be enabled." (`paths["/v1.0/myorg/groups/{groupId}/AssignToDataflowStorage"]["post"].description`) "To unassign the specified workspace from a Power BI dataflow storage account, provide an empty GUID (`00000000-0000-0000-0000-000000000000`) as the `dataflowStorageId`." (`paths["/v1.0/myorg/groups/{groupId}/AssignToDataflowStorage"]["post"].description`)
Required Scope: StorageAccount.ReadWrite.All and Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/AssignToDataflowStorage"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflow-storage-accounts/groups-assign-to-dataflow-storage

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/AssignToDataflowStorage`.
URI parameter: `groupId` (path, required, string uuid) — the workspace ID.
Request body (`AssignToDataflowStorageRequest`): `dataflowStorageId` (required, string uuid) — the Power BI dataflow storage account ID; supplying the empty GUID `00000000-0000-0000-0000-000000000000` unassigns the workspace from any dataflow storage account instead.
Responses: 200 OK.
Sample request body: an object holding only the required uuid string `dataflowStorageId`; sample response is a bare 200 status code with no response body.

## Notes

This operation is a write: it changes which dataflow storage account a workspace is linked to (or clears that link with the empty-GUID convention) and returns no representation.
