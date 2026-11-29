---
plane: PowerBI
spotultra_id: "137"
operation_id: Groups_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToCapacity
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 137 — Groups_AssignToCapacity

## Operation

POST `/v1.0/myorg/groups/{groupId}/AssignToCapacity` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation assigns a specified Power BI workspace, identified by `groupId` in the path, to a specified capacity, identified by a `capacityId` in the request body. It moves the named workspace onto that capacity's compute resources and billing, using the Power BI REST API surface rather than the Fabric REST API surface. The call always requires an explicit workspace ID — it never targets the caller's own personal workspace implicitly.

The request body's `capacityId` can also be set to the empty GUID (`00000000-0000-0000-0000-000000000000`), which the documentation states unassigns the workspace instead — so this single endpoint carries both the assign and unassign behavior for an explicit workspace on the Power BI plane, distinguished only by which `capacityId` value is sent.

## What it returns or changes

On success the call returns 200 OK with no described response body, unlike the Fabric plane's equivalent, which responds 202 Accepted for an asynchronous operation. The tenant-state change is that the named workspace becomes associated with the named capacity (or, if an empty GUID was sent, becomes unassigned from its current capacity).

## Who can call it and at what scope

This operation is not caller-scoped to a personal workspace — it can be pointed at any workspace the caller administers, by supplying that workspace's `groupId`. The user must have administrator rights or assign permissions on the capacity. The required delegated scopes are `Capacity.ReadWrite.All` and `Workspace.ReadWrite.All`. This call can also be made by a service principal profile.

## Limitations

None stated beyond the permission and scope requirements above.
