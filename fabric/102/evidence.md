---
plane: Fabric
spotultra_id: "102"
operation_id: Workloads_ListWorkloadAssignments
capability: workloads/workload-assignments/list
method: GET
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 102 — Workloads_ListWorkloadAssignments

## Spec source

`tools/sources/authoring/workloads/actions/workload-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "102"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workloads/actions/workload-assignments.json` (spec record)

List all workload assignments. The result contains a list of assignments which can be filtered by the workload ID and assignment type. (`paths["/v1/admin/workloads/assignments"]["get"].summary`)
This API supports pagination. (`paths["/v1/admin/workloads/assignments"]["get"].description`)
Note: Only published workloads are visible. (`paths["/v1/admin/workloads/assignments"]["get"].description`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workloads/assignments"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/workloads/assignments"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/workloads/assignments"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workloads/list-workload-assignments

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workloads/assignments`, with optional query parameters `continuationToken`, `Type`, and `workloadId`.
URI parameters: `continuationToken` (string) fetches the next page of the list; `Type` (`WorkloadAssignmentType`) filters by assignment type, a set that may gain new values over time; `workloadId` (string) filters by workload ID.
Response 200: `WorkloadAssignments` — a paginated list of workload assignments, containing assignments for workloads to capacities, workspaces, or tenant.
`WorkloadAssignments.value` is an array of `BaseWorkloadAssignment` items, each one of `WorkloadCapacityAssignment`, `WorkloadTenantAssignment`, or `WorkloadWorkspaceAssignment`.
`WorkloadAssignmentType` enumeration values: Capacity — the workload is assigned to a specific capacity; Workspace — the workload is assigned to a specific workspace; Tenant — the workload is assigned to the entire tenant scope.
`WorkloadCapacityAssignment` fields: `id` (assignment identifier), `type` (Capacity), `workloadId`, `capacityId`, `capacityName`.
`WorkloadTenantAssignment` fields: `id`, `type` (Tenant), `workloadId`.
`WorkloadWorkspaceAssignment` fields: `id`, `type` (Workspace), `workloadId`, `workspaceId`, `workspaceName`.
Response also carries `continuationToken` and `continuationUri` for paging through further batches, removed from the response once there are no more records.
Error responses: 429 Too Many Requests returns a `Retry-After` header; other status codes include WorkloadNotFound (provided workload ID can't be found), PrivateLinksUnsupported (the API isn't supported with Private Links enabled), Unauthorized (the caller doesn't have permission to call the API), TooManyRequests, and InternalServerError.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workloads/list-workloads

Workloads come back whether assigned or not when `AssignmentStatus` is omitted or equals `AssignmentStatus.Any`; that assignment-status filter is optional, and it narrows what would otherwise be the complete workload list.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workloads`, with optional query parameters `assignmentStatus` and `continuationToken` — no `workloadId` or assignment-`Type` filter, and no per-assignment records.
Response 200: `WorkloadAssignmentInfos`, a paged result with one `WorkloadAssignmentInfo` entry per tenant workload (not per assignment record), each carrying `id`, `name`, `publisher`, `isAssignable`, `isAssignedToTenant`, `assignedCapacitiesCount` and `assignedWorkspacesCount`.
This confirms List Workloads returns the catalog of workload types with aggregate assignment-status counts, distinct from List Workload Assignments' individual assignment records (one row per capacity, workspace, or tenant assignment).
