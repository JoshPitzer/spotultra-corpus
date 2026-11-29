---
plane: Fabric
spotultra_id: "52"
operation_id: Domains_RoleAssignmentsBulkAssign
capability: user-access/domain-role-assignments/bulk-assign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkAssign
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 52 — Domains_RoleAssignmentsBulkAssign

## Spec source

`tools/sources/authoring/user-access/actions/domain-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "52"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/domain-role-assignments.json` (spec record)

Assign the specified admins or contributors to the domain. (`paths["/v1/admin/domains/{domainId}/roleAssignments/bulkAssign"]["post"].summary`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/roleAssignments/bulkAssign"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/roleAssignments/bulkAssign"]["post"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/admin/domains/{domainId}/roleAssignments/bulkAssign"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/role-assignments-bulk-assign

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/roleAssignments/bulkAssign`.
URI parameter: `domainId` (path, required, string, uuid) — the domain ID.
Request body (`DomainRoleAssignmentRequest`): `type` (required, `DomainRole`: Admin or Contributor) — the update request type; `principals` (array of Principal — User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant) — the principals that will be assigned to the domain role.
Responses: 200 OK on success (no body); 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes PrincipalWithDomainRoleAssignmentAlreadyExists and UnsupportedPrincipalTypeForDomainAdminAssignment.
Sample requests: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/roleAssignments/bulkAssign` with a body holding the required `type` (string, `DomainRole`) and a `principals` array whose entries carry the required `id` (string, uuid) and `type` (string), each answered with 200 OK and no body.
