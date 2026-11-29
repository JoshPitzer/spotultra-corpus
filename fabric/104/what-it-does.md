---
plane: Fabric
spotultra_id: "104"
operation_id: Workloads_DeleteWorkloadAssignment
capability: workloads/workload-assignments/delete
method: DELETE
path: /v1/admin/workloads/assignments/{assignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 104 — Workloads_DeleteWorkloadAssignment

## Operation

DELETE `/v1/admin/workloads/assignments/{assignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a single workload assignment, identified by its assignment ID. A workload assignment is the record that links a Fabric workload to a capacity, a workspace, or the entire tenant; deleting it removes that link. The operation does not delete or otherwise modify the workload itself, only the assignment record that ties the workload to the capacity, workspace, or tenant scope it had been assigned to.

Because the assignment ID alone identifies the assignment to delete, the same operation removes a capacity assignment, a workspace assignment, or a tenant-wide assignment — the caller does not need to specify which type it is. On success, the workload is no longer assigned to whatever capacity, workspace, or tenant scope that particular assignment covered.

## What it returns or changes

A successful call returns 200 OK with no response body, indicating the assignment was deleted successfully. The tenant state change is the removal of that one workload assignment record: the workload it referenced is no longer linked to the capacity, workspace, or tenant scope that assignment established. The only input is the `assignmentId` path parameter; there are no optional parameters that alter behavior.

## Who can call it and at what scope

This is a tenant-wide, admin-scoped operation: it deletes a workload assignment across the tenant's Fabric admin surface, not something limited to the caller's own workspaces. The caller must be a Fabric administrator or authenticate using a service principal. The required delegated scope is Tenant.ReadWrite.All. Supported identities are a user, a service principal, and a managed identity.

## Limitations

Maximum 200 requests per hour. The API is not supported with Private Links enabled (returns the `PrivateLinksUnsupported` error code). No other limitations are stated.
