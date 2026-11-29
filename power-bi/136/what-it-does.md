---
plane: PowerBI
spotultra_id: "136"
operation_id: Groups_UpdateGroup
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 136 — Groups_UpdateGroup

## Operation

PATCH `/v1.0/myorg/groups/{groupId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates a specified Power BI workspace (called a "group" in this part of the API), identified by its group/workspace ID. It changes the workspace's name, its default dataset storage format, or both, by sending only the fields that need to change in the request body.

What can actually be changed depends on the capacity the workspace is assigned to: for workspaces on Shared capacities, only the name can be updated; for workspaces on Premium capacities, both the name and the default dataset storage format (`Small` or `Large`) can be updated. In every case, the new workspace name must be unique within the organization.

This is a targeted property update on an existing workspace: it does not create a workspace, delete one, or change its role assignments or capacity assignment.

## What it returns or changes

On success, the workspace's `name` and/or `defaultDatasetStorageFormat` are updated in the tenant. The response is a 200 OK with no documented response body — the caller confirms the change succeeded from the status code alone rather than from returned workspace data.

## Who can call it and at what scope

This operation is caller-scoped: it acts only on the single workspace identified by `groupId` in the path, not tenant-wide. It can be called by a service principal profile. The required scope is Workspace.ReadWrite.All.

## Limitations

For Shared capacities, only the name can be updated. For Premium capacities, only the name and defaultDatasetStorageFormat can be updated. The workspace name must be unique inside the organization.
