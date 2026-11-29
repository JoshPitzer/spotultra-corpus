---
plane: Fabric
spotultra_id: "103"
operation_id: Workloads_CreateWorkloadAssignment
capability: workloads/workload-assignments/create
method: POST
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 103 — Workloads_CreateWorkloadAssignment

## Operation

POST `/v1/admin/workloads/assignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new workload assignment in a Fabric tenant, binding a workload (identified by a workload ID such as a sample or custom workload's identifier) to one of three scopes: a specific capacity, a specific workspace, or the entire tenant. The caller submits one of three request shapes depending on the desired scope — a capacity assignment request carrying a capacity ID, a workspace assignment request carrying a workspace ID, or a tenant assignment request that names no additional target because it applies tenant-wide.

The assignment this operation creates is what makes a workload available or active for the target it names. A capacity assignment ties the workload to one capacity, a workspace assignment ties it to one workspace, and a tenant assignment extends it across the whole tenant. On success, the service returns the newly created assignment record, including a system-generated assignment ID and, for capacity or workspace assignments, the display name of the target.

Because this is a creation operation, it does not read or enumerate assignments that already exist — it produces one new assignment record per call. If the referenced workload, capacity, or workspace cannot be found, or the workspace is not associated with a capacity, or its capacity's SKU tier is unsupported, the request fails with a specific error code rather than creating the assignment.

## What it returns or changes

On success (HTTP 201), the response body is a workload assignment record: an `id` (the new assignment's unique identifier), the `workloadId`, and the `type` of assignment created (Capacity, Workspace, or Tenant). A capacity assignment additionally returns `capacityId` and `capacityName`; a workspace assignment additionally returns `workspaceId` and `workspaceName`. The request body's `type` field determines which of the three assignment shapes is created and, correspondingly, which target-identifying field (`capacityId` or `workspaceId`) is required — a tenant assignment requires neither.

## Who can call it and at what scope

This operation is tenant-wide in effect: it changes the workload assignment state of the tenant (or one of its capacities or workspaces), not just data scoped to the calling identity. The caller must be a Fabric administrator or authenticate using a service principal, and the call requires the Tenant.ReadWrite.All delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 200 requests per hour. The API is not supported with Private Links enabled (calls made under that configuration fail with PrivateLinksUnsupported). When the rate limit is exceeded, the response includes a `Retry-After` header specifying the wait time in seconds before retrying.
