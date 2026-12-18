---
plane: Fabric
spotultra_id: "49"
operation_id: Domains_AssignDomainWorkspacesByCapacities
capability: domains/domain-workspaces/assign-by-capacities
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByCapacities
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

## Spec source

`tools/sources/authoring/domains/actions/domain-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "49"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domain-workspaces.json` (spec record)

Assign all workspaces that reside on the specified capacities to the specified domain. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByCapacities"]["post"].summary`)
Preexisting domain assignments will be overridden unless bulk reassignment is blocked by domain management tenant settings. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByCapacities"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByCapacities"]["post"].description`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByCapacities"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByCapacities"]["post"].description`)
Limitations: maximum 10 requests per one minute per principal. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByCapacities"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/assign-domain-workspaces-by-capacities

Microsoft Entra supported identities: User — Yes. Service principal and managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/assignWorkspacesByCapacities`.
URI parameter: `domainId` (path, required, string uuid) — the domain ID.
Request body: `capacitiesIds` — string[] (uuid) — the capacity IDs.
Responses: 202 Accepted — operation is in progress, with `Location`, `Retry-After`, and `x-ms-operation-id` headers. 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error code UnknownError.

## Service behaviour

The upstream spec lists `capacitiesIds` as the request's only member but does not mark it
required. Its sibling Fabric 48, whose only member `workspacesIds` was likewise optional, answered
400 `InvalidInput` on 2026-12-17 (UTC) when sent without it. A request without capacity IDs names
no workspaces to assign, so the spec copy and the contract require `capacitiesIds` with at least
one ID. This operation itself was not sent without it.
