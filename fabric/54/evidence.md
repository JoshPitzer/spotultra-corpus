---
plane: Fabric
spotultra_id: "54"
operation_id: Domains_SyncRoleAssignmentsToSubdomains
capability: user-access/domain-role-assignments/sync-to-subdomains
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

## Spec source

`tools/sources/authoring/user-access/actions/domain-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "54"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/domain-role-assignments.json` (spec record)

Sync the role assignments from the specified domain to its subdomains. (`paths["/v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains"]["post"].summary`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/sync-role-assignments-to-subdomains

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains`.
URI parameter: `domainId` (path, required, string, uuid) — the domain ID.
Request body (`SyncRoleAssignmentsToSubdomainsRequest`): one required member, `role` (`DomainRole`: `Admin` or `Contributor`). Only the assignments that hold that role are copied from the domain to each of its subdomains.
Responses: 200 OK on success (no body); 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes SyncingAdminsToSubdomainsIsNotSupported and DomainNotFound.
Sample request: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains` with a body holding only the required `role` member (string, `DomainRole`), answered with 200 OK and no body.
