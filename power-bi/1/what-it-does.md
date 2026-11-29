---
plane: PowerBI
spotultra_id: "1"
operation_id: Groups_AssignMyWorkspaceToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/AssignToCapacity
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

## Operation

POST `/v1.0/myorg/AssignToCapacity` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation assigns the calling identity's own "My workspace" — the personal workspace tied to that identity, not any workspace named by an ID — to a specified capacity, given in the request body as `capacityId`. The path takes no workspace identifier at all; there is no way to point this call at any workspace other than the caller's own.

The request body's `capacityId` can also be set to the empty GUID (`00000000-0000-0000-0000-000000000000`), which the documentation states unassigns My workspace instead — so this single endpoint carries both the assign and unassign behavior for My workspace, distinguished only by which `capacityId` value is sent.

## What it returns or changes

On success the call returns 200 OK with no described response body. The tenant-state change is that the caller's My workspace becomes associated with the named capacity (or, if an empty GUID was sent, becomes unassigned from its current capacity).

## Who can call it and at what scope

This operation is strictly caller-scoped: it always targets the calling identity's own "My workspace" and cannot be directed at any other workspace, regardless of what capacity administration rights the caller holds elsewhere. The user must have administrator rights or Assign permission on the capacity. The required delegated scopes are `Capacity.ReadWrite.All` and `Workspace.ReadWrite.All`.

## Limitations

None stated beyond the permission and scope requirements above.
