---
plane: Fabric
spotultra_id: "56"
operation_id: Domains_UnassignDomainWorkspacesByIds
capability: domains/domain-workspaces/unassign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/unassignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 56 — Domains_UnassignDomainWorkspacesByIds

## Spec source

`tools/sources/authoring/domains/actions/domain-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "56"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domain-workspaces.json` (spec record)

Unassign workspaces from the specified domain by workspace ID. (`paths["/v1/admin/domains/{domainId}/unassignWorkspaces"]["post"].summary`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/unassignWorkspaces"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/unassignWorkspaces"]["post"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/admin/domains/{domainId}/unassignWorkspaces"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/unassign-domain-workspaces-by-ids

Microsoft Entra supported identities: User — Yes. Service principal and managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/unassignWorkspaces`.
URI parameter: `domainId` (path, required, string uuid) — the domain ID.
Request body: `workspacesIds`, a string[] of uuid values giving the IDs of the workspaces to unassign from the domain.
Responses: 200 OK — request completed successfully (no body). 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error code UnknownError.
