---
plane: Fabric
spotultra_id: "48"
operation_id: Domains_AssignDomainWorkspacesByIds
capability: domains/domain-workspaces/assign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 48 — Domains_AssignDomainWorkspacesByIds

## Spec source

`tools/sources/authoring/domains/actions/domain-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "48"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domain-workspaces.json` (spec record)

Assign workspaces to the specified domain by workspace ID. (`paths["/v1/admin/domains/{domainId}/assignWorkspaces"]["post"].summary`)
Preexisting domain assignments will be overridden unless bulk reassignment is blocked by domain management tenant settings. (`paths["/v1/admin/domains/{domainId}/assignWorkspaces"]["post"].description`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/assignWorkspaces"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/assignWorkspaces"]["post"].description`)
Limitations: maximum 10 requests per one minute per principal. (`paths["/v1/admin/domains/{domainId}/assignWorkspaces"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/assign-domain-workspaces-by-ids

Microsoft Entra supported identities: User — Yes. Service principal and managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/assignWorkspaces`.
URI parameter: `domainId` (path, required, string uuid) — the domain ID.
Request body: `workspacesIds` (string[] of uuid) lists, by ID, the workspaces to be assigned to the domain.
Responses: 200 OK — request completed successfully (no body). 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error codes DomainNotFound (the provided domain was not found) and UnknownError.
