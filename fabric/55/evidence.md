---
plane: Fabric
spotultra_id: "55"
operation_id: Domains_UnassignAllDomainWorkspaces
capability: domains/domain-workspaces/unassign-all
method: POST
path: /v1/admin/domains/{domainId}/unassignAllWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 55 — Domains_UnassignAllDomainWorkspaces

## Spec source

`tools/sources/authoring/domains/actions/domain-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "55"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domain-workspaces.json` (spec record)

Unassign all workspaces from the specified domain. (`paths["/v1/admin/domains/{domainId}/unassignAllWorkspaces"]["post"].summary`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/unassignAllWorkspaces"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/unassignAllWorkspaces"]["post"].description`)
Limitations: maximum 10 requests per one minute per principal. (`paths["/v1/admin/domains/{domainId}/unassignAllWorkspaces"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/unassign-all-domain-workspaces

Microsoft Entra supported identities: User — Yes. Service principal and managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/unassignAllWorkspaces`.
URI parameter: `domainId` (path, required, string uuid) — the domain ID.
No request body.
Responses: 200 OK — request completed successfully (no body). 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error code UnknownError.
