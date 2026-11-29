---
plane: Fabric
spotultra_id: "101"
operation_id: Workloads_ListWorkloads
capability: workloads/workloads/list
method: GET
path: /v1/admin/workloads
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 101 — Workloads_ListWorkloads

## Operation

GET `/v1/admin/workloads` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the catalog of workloads known to the tenant — the Fabric and partner-published workload types themselves, such as `Fabric.TestWorkload` or a sample ISV workload, rather than any particular assignment of a workload to a capacity or workspace. Only published workloads are visible in the result.

The caller can optionally filter the returned catalog by assignment status: all workloads, only those assigned somewhere in the tenant (to the tenant scope, or to at least one workspace or capacity), or only those with no assignment anywhere. The call supports pagination, so a large catalog is retrieved page by page using a continuation token.

## What it returns or changes

Each returned workload entry carries its identifier, display name, and publisher, plus three flags/counts that summarize — but do not enumerate — its assignment footprint: whether it is assignable at all (`isAssignable`), whether it is assigned to the tenant scope (`isAssignedToTenant`), and how many capacities and how many workspaces it is assigned to (`assignedCapacitiesCount`, `assignedWorkspacesCount`). The optional `assignmentStatus` query parameter (`Any`, `Assigned`, or `Unassigned`) narrows the catalog to workloads matching that assignment state; the optional `continuationToken` parameter fetches the next page of results. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

Results are tenant-wide: this operation returns the workload catalog for the entire tenant, not anything scoped to the calling user's own workspaces or capacities. The caller must be a Fabric administrator or authenticate using a service principal, and must hold the `Tenant.Read.All` or `Tenant.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 200 requests per hour. The API is not supported with Private Links enabled. Only published workloads are visible in results.
