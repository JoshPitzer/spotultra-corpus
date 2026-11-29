---
plane: Fabric
spotultra_id: "153"
operation_id: Workspaces_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToCapacity
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 153 — Workspaces_AssignToCapacity

## Operation

POST `/v1/workspaces/{workspaceId}/assignToCapacity` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation assigns a specified Fabric workspace, identified by its workspace ID, to a specified capacity, identified by a capacity ID in the request body. Assigning a workspace to a capacity determines which set of compute resources the workspace's items run against, and moves the workspace onto that capacity's billing and performance envelope. The call targets exactly one workspace, named explicitly by `workspaceId` in the path; it never targets any workspace implicitly.

The capacity being assigned to must be a type the workspace's contents are compatible with. Workspaces containing Fabric items other than Power BI items can only be assigned to a Fabric capacity, a Fabric trial capacity, or a Power BI Premium capacity — they cannot be assigned to a plain Power BI capacity that lacks Fabric support. Fabric items also don't support migrating across regions as part of this assignment, so the target capacity's region matters.

The request is processed asynchronously: the call itself only submits the assignment request.

## What it returns or changes

On success the call returns 202 Accepted, indicating the request was accepted and the assignment is in progress rather than already complete. The response carries no body describing the outcome; the caller does not receive assignment results synchronously. The tenant-state change is that the named workspace becomes associated with the named capacity once the underlying assignment finishes. A 429 response signals the service rate limit was exceeded and includes a `Retry-After` header stating how long to wait before retrying.

## Who can call it and at what scope

This operation is not caller-scoped to a personal workspace — it can be pointed at any workspace the caller administers, by supplying that workspace's ID. The caller must have either contributor permissions on the capacity or be a capacity Admin, and must additionally hold the admin role on the workspace itself. The required delegated scopes are `Capacity.ReadWrite.All` and `Workspace.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

Fabric items (non-PowerBI) don't support migration across region. Workspaces containing Fabric items (non-PowerBI) can only be assigned to a Fabric, Fabric trial, or Power BI Premium capacity. The service enforces a rate limit; when exceeded, the response is 429 with a `Retry-After` header.
