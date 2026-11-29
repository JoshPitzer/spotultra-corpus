---
plane: Fabric
spotultra_id: "101"
operation_id: Workloads_ListWorkloads
capability: workloads/workloads/list
method: GET
path: /v1/admin/workloads
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 101 — Workloads_ListWorkloads

## Spec source

`tools/sources/authoring/workloads/actions/workloads.json` — the operation located by `"x-spotultra-spotultra-id": "101"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workloads/actions/workloads.json` (spec record)

Note: Only published workloads are visible. (`paths["/v1/admin/workloads"]["get"].description`)
This API supports pagination. (`paths["/v1/admin/workloads"]["get"].description`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workloads"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All (`paths["/v1/admin/workloads"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/workloads"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workloads/list-workloads

Returns all workloads, optionally filtered by assignment status. If AssignmentStatus is not specified or set to AssignmentStatus.Any, the result includes assigned workloads and unassigned workloads.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workloads`, with optional query parameters `assignmentStatus` and `continuationToken`.
`assignmentStatus` values: Any (workloads that are assigned or unassigned), Assigned (workloads assigned to the tenant or to at least one workspace or capacity in the tenant), Unassigned (workloads not assigned to the tenant, any workspace, or any capacity in the tenant).
Response type `WorkloadAssignmentInfos`: a paginated list of workloads in the tenant, containing workload information with assignment status details, with fields `value` (array of `WorkloadAssignmentInfo`), `continuationToken`, `continuationUri`.
`WorkloadAssignmentInfo` fields: `id` (unique identifier of the workload), `name` (display name), `publisher`, `isAssignable` (when true, the workload can be assigned to tenant, capacities, or workspaces), `isAssignedToTenant` (when true, the workload is available across the entire tenant), `assignedCapacitiesCount` (number of capacities to which the workload has been assigned), `assignedWorkspacesCount` (number of workspaces to which the workload has been assigned).
Each entry in `value` carries the `id`, `name` and `publisher` strings, the `isAssignable` and `isAssignedToTenant` booleans, and the `assignedCapacitiesCount` and `assignedWorkspacesCount` integers, all always present.
Error codes: BadRequest (invalid query parameters), PrivateLinksUnsupported (API not supported with Private Links enabled), Unauthorized (caller lacks permission), TooManyRequests, InternalServerError.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workloads/list-workload-assignments

This sibling operation returns assignment records of every type unless the caller sets one of its two optional filters, `workloadId` or `Type`.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workloads/assignments`, with optional query parameters `continuationToken`, `Type` (WorkloadAssignmentType), and `workloadId`.
Response type `WorkloadAssignments`: pages of assignment records, each tying a workload to a capacity, a workspace or the tenant. It differs from `WorkloadAssignmentInfos`, which describes the workloads themselves together with summary counts of their assignments.
`WorkloadAssignmentType` values: Capacity, Workspace, Tenant — each assignment record identifies a workload plus one specific capacity, workspace, or the tenant it is assigned to.
Same permissions, required delegated scopes, limitations, and supported identities as List Workloads (Fabric administrator or service principal; Tenant.Read.All or Tenant.ReadWrite.All; 200 requests per hour; User, Service principal, Managed identities all supported).
