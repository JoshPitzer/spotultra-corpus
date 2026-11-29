---
plane: Fabric
spotultra_id: "104"
operation_id: Workloads_DeleteWorkloadAssignment
capability: workloads/workload-assignments/delete
method: DELETE
path: /v1/admin/workloads/assignments/{assignmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 104 — Workloads_DeleteWorkloadAssignment

## Spec source

`tools/sources/authoring/workloads/actions/workload-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "104"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workloads/actions/workload-assignments.json` (spec record)

Delete workload assignment. (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].summary`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].description`)
200 OK response: "OK. Assignment deleted successfully." (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].responses["200"].description`) (no response body).
Error codes on non-200 responses: AssignmentNotFound ("Provided assignment ID can't be found." (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].responses.default.description`)), PrivateLinksUnsupported ("The API is not supported with Private Links enabled." (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].responses.default.description`)), Unauthorized ("The caller doesn't have permission to call the API." (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].responses.default.description`)), TooManyRequests ("The caller has exceeded the number of requests allowed in the current time frame and further requests will fail." (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].responses.default.description`)), InternalServerError ("Unexpected server error." (`paths["/v1/admin/workloads/assignments/{assignmentId}"]["delete"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workloads/delete-workload-assignment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/admin/workloads/assignments/{assignmentId}`
URI parameter: assignmentId (path, required, string uuid, "Assignment ID.").
A request is `DELETE https://api.fabric.microsoft.com/v1/admin/workloads/assignments/{assignmentId}` with no body, and a successful response returns status code 200.
429 Too Many Requests responses include a `Retry-After` header stating, in seconds, how long the client must wait before sending additional requests.
