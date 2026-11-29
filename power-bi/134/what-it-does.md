---
plane: PowerBI
spotultra_id: "134"
operation_id: Groups_DeleteGroup
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 134 — Groups_DeleteGroup

## Operation

DELETE `/v1.0/myorg/groups/{groupId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently deletes the specified Power BI workspace, identified by its group ID. "Group" is the Power BI REST API's name for a workspace, so calling this operation removes the workspace itself from the tenant.

The operation takes only the workspace's ID as input; it removes the workspace entirely rather than updating its membership, settings, or contents.

## What it returns or changes

On success, the workspace identified by `groupId` is removed. The response carries no additional data beyond the 200 OK confirmation that the request succeeded. The only input is the `groupId` path parameter, which identifies which workspace is deleted; there are no optional parameters that change the scope of what gets removed.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `groupId` — other workspaces are unaffected — but within that workspace the deletion is total, removing it for every member, not just for the caller. The caller needs the Workspace.ReadWrite.All scope, and this API call can specifically be made by a service principal profile, as documented for Power BI Embedded multi-tenancy scenarios.

## Limitations

None stated.
