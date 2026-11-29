---
plane: Fabric
spotultra_id: "102"
operation_id: Workloads_ListWorkloadAssignments
capability: workloads/workload-assignments/list
method: GET
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 102 — Workloads_ListWorkloadAssignments

## Operation

GET `/v1/admin/workloads/assignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists all workload assignments across the tenant: every place a Fabric workload has been assigned, whether to a specific capacity, a specific workspace, or the entire tenant. Each item in the result is one assignment record, not one workload — a single workload that is assigned to two capacities and a workspace produces three separate assignment records.

Results can be narrowed with two optional query filters: `Type` restricts the list to one assignment kind (Capacity, Workspace, or Tenant), and `workloadId` restricts the list to assignments of one particular workload. Both filters can be combined, and either can be omitted to see all assignments of all types for all workloads. Only published workloads are visible in the results.

The operation is read-only and supports pagination through a continuation token, so it can be called repeatedly to page through a large tenant's full set of assignments.

## What it returns or changes

The response is a paginated list of assignment records. A capacity assignment carries the assignment `id`, the `workloadId`, and the target `capacityId`/`capacityName`. A workspace assignment carries the assignment `id`, `workloadId`, and target `workspaceId`/`workspaceName`. A tenant assignment carries just the assignment `id` and `workloadId`, since a tenant assignment has no further target to name. When more records remain, the response also includes a `continuationToken` and `continuationUri` to fetch the next batch; these are absent once the list is exhausted. The `Type` parameter selects which assignment kind is returned, and `workloadId` narrows the list to one workload's assignments.

## Who can call it and at what scope

Results are tenant-wide: this operation surfaces workload assignments across the entire tenant, not just assignments visible to or created by the calling identity. The caller must be a Fabric administrator or authenticate using a service principal. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are a user (Fabric administrator), and service principals and managed identities.

## Limitations

Maximum 200 requests per hour. The response is paginated. Only published workloads are visible in the results.
