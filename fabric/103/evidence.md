---
plane: Fabric
spotultra_id: "103"
operation_id: Workloads_CreateWorkloadAssignment
capability: workloads/workload-assignments/create
method: POST
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 103 — Workloads_CreateWorkloadAssignment

## Spec source

`tools/sources/authoring/workloads/actions/workload-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "103"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workloads/actions/workload-assignments.json` (spec record)

Create workload assignment. (`paths["/v1/admin/workloads/assignments"]["post"].summary`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workloads/assignments"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All (`paths["/v1/admin/workloads/assignments"]["post"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/workloads/assignments"]["post"].description`)
The request body can be one of three shapes: CreateWorkloadCapacityAssignmentRequest ("Request for creating a capacity workload assignment. Assigns a workload to a specific capacity." (`definitions["admin.CreateWorkloadCapacityAssignmentRequest"].description`)), CreateWorkloadTenantAssignmentRequest ("Request for creating a tenant workload assignment. Assigns a workload to the entire tenant scope." (`definitions["admin.CreateWorkloadTenantAssignmentRequest"].description`)), or CreateWorkloadWorkspaceAssignmentRequest ("Request for creating a workspace workload assignment. Assigns a workload to a specific workspace." (`definitions["admin.CreateWorkloadWorkspaceAssignmentRequest"].description`)).
CreateWorkloadCapacityAssignmentRequest fields: capacityId (required, string uuid, "The unique identifier of the capacity to assign the workload to." (`definitions["admin.CreateWorkloadCapacityAssignmentRequest"].properties.capacityId.description`)), type (required, string: Capacity), workloadId (required, string, "The unique identifier of the workload to assign." (`definitions["admin.CreateWorkloadBaseAssignmentRequest"].properties.workloadId.description`)).
CreateWorkloadWorkspaceAssignmentRequest fields: type (required, string: Workspace), workloadId (required, string), workspaceId (required, string uuid, "The unique identifier of the workspace to assign the workload to." (`definitions["admin.CreateWorkloadWorkspaceAssignmentRequest"].properties.workspaceId.description`)).
201 Created response returns BaseWorkloadAssignment, which can be WorkloadCapacityAssignment, WorkloadWorkspaceAssignment, or WorkloadTenantAssignment, described as "Created. Workload assignment created successfully." (`paths["/v1/admin/workloads/assignments"]["post"].responses["201"].description`)
WorkloadAssignmentType enumeration: "The type of workload assignment. Specifies whether a workload is assigned to a capacity, workspace, or tenant. Additional assignment types may be added over time." (`definitions["admin.WorkloadAssignmentType"].description`) Values: Capacity ("The workload is assigned to a specific capacity." (`definitions["admin.WorkloadAssignmentType"]["x-ms-enum"].values[0].description`)), Workspace ("The workload is assigned to a specific workspace." (`definitions["admin.WorkloadAssignmentType"]["x-ms-enum"].values[1].description`)), Tenant ("The workload is assigned to the entire tenant scope." (`definitions["admin.WorkloadAssignmentType"]["x-ms-enum"].values[2].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workloads/create-workload-assignment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/workloads/assignments`
CreateWorkloadTenantAssignmentRequest fields: type (required, string: Tenant), workloadId (required, string).
For a `Capacity` assignment, the 201 response carries `id` (uuid), `type` and `workloadId` (always present) and the branch members `capacityId` (uuid) and `capacityName` (string).
For a `Tenant` assignment, the 201 response carries only `id` (uuid), `type` and `workloadId`, with no capacity or workspace members.
For a `Workspace` assignment, the 201 response carries `id` (uuid), `type` and `workloadId` (always present) and the branch members `workspaceId` (uuid) and `workspaceName` (string).
Error codes on non-201 responses: WorkloadNotFound, PrivateLinksUnsupported, Unauthorized, TooManyRequests, InternalServerError, BadRequest (invalid request type, missing capacity/workspace IDs, invalid capacity/workspace ID), CapacityNotFound, WorkspaceNotFound, WorkspaceHaveNoCapacity, WorkspaceHaveUnsupportedSKU.
429 Too Many Requests responses include a `Retry-After` header stating how long, in seconds, the client must wait before retrying.
