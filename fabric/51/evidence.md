---
plane: Fabric
spotultra_id: "51"
operation_id: Domains_ListRoleAssignments
capability: user-access/domain-role-assignments/list
method: GET
path: /v1/admin/domains/{domainId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 51 — Domains_ListRoleAssignments

## Spec source

`tools/sources/authoring/user-access/actions/domain-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "51"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/domain-role-assignments.json` (spec record)

Returns a list of domain role assignments. (`paths["/v1/admin/domains/{domainId}/roleAssignments"]["get"].summary`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/roleAssignments"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/roleAssignments"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/list-role-assignments

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/roleAssignments`, with optional parameters `GET https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/roleAssignments?continuationToken={continuationToken}`.
URI parameters: `domainId` is a required path value (string, uuid) that identifies the domain; `continuationToken` is an optional query string that carries the paging token used to fetch the following page.
Responses: 200 OK returns `DomainRoleAssignments`; 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes DomainNotFound and UnknownError.
`DomainRoleAssignments` fields: `continuationToken`, `continuationUri`, `value` (array of `DomainRoleAssignment`).
`DomainRoleAssignment` fields: `principal` (one of EntireTenantPrincipal, GroupPrincipal, ServicePrincipalPrincipal, ServicePrincipalProfilePrincipal, UserPrincipal), `role` (`DomainRole`: Admin or Contributor).
Sample response: a 200 body with an optional `value` array whose entries always carry `role` (string, `DomainRole`) and a `principal` with `id` (string, uuid) and `type` (string), plus an optional `displayName` and optional details that depend on the principal type, next to optional `continuationToken` and `continuationUri` strings.
