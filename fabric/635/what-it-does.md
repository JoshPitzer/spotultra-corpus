---
plane: Fabric
spotultra_id: "635"
operation_id: Workspaces_UnassignFromCapacity
capability: workspaces-folders/capacity-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromCapacity
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 635 — Workspaces_UnassignFromCapacity

## Operation

POST `/v1/workspaces/{workspaceId}/unassignFromCapacity` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes the capacity assignment from a specified Fabric workspace, identified by its workspace ID in the path. Once unassigned, the workspace is no longer associated with any capacity, and its items no longer draw compute resources from that capacity. The call takes no request body — it names only the workspace to unassign, not a capacity, because there is nothing to unassign to.

There is a stated limitation on this action: workspaces that contain Fabric items other than Power BI items cannot be unassigned from a capacity of a supported type. This mirrors the assignment-side rule that such workspaces can only run on capacity types (Fabric, Fabric trial, or Power BI Premium) that support those item types — the platform prevents removing that support out from under items that depend on it.

Like the assignment operation, this call is processed asynchronously: submitting the request does not mean the unassignment has completed by the time the response returns.

## What it returns or changes

On success the call returns 202 Accepted, indicating the request was accepted and the unassignment is in progress rather than already complete. The response carries no body. The tenant-state change is that the named workspace's association with its current capacity is removed once the underlying operation finishes. A 429 response signals the service rate limit was exceeded and includes a `Retry-After` header stating how long to wait before retrying.

## Who can call it and at what scope

This operation is not caller-scoped to a personal workspace — it can be pointed at any workspace the caller administers, by supplying that workspace's ID. The caller must hold the admin role on the workspace. The required delegated scopes are `Capacity.ReadWrite.All` and `Workspace.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

Workspaces with Fabric items (non-PowerBI) cannot be unassigned from capacity of a supported type. The service enforces a rate limit; when exceeded, the response is 429 with a `Retry-After` header.
