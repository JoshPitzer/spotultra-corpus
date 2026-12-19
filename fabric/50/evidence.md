---
plane: Fabric
spotultra_id: "50"
operation_id: Domains_AssignDomainWorkspacesByPrincipals
capability: domains/domain-workspaces/assign-by-principals
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByPrincipals
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

## Spec source

`tools/sources/authoring/domains/actions/domain-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "50"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domain-workspaces.json` (spec record)

Assign workspaces to the specified domain, when one of the specified principals has admin permission in the workspace. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals"]["post"].summary`)
Preexisting domain assignments will be overridden unless bulk reassignment is blocked by domain management tenant settings. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals"]["post"].description`)
Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals"]["post"].description`)
Limitations: maximum 10 requests per one minute per principal. (`paths["/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/assign-domain-workspaces-by-principals

Microsoft Entra supported identities: User — Yes. Service principal and managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals`.
URI parameter: `domainId` (path, required, string uuid) — the domain ID.
Request body: `principals` — an array of Principal objects (UserPrincipal, ServicePrincipalPrincipal, GroupPrincipal, ServicePrincipalProfilePrincipal, or EntireTenantPrincipal) — the principals that are admins of the workspaces.
Responses: 202 Accepted — operation is in progress, with `Location`, `Retry-After`, and `x-ms-operation-id` headers. 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error code UnknownError.

## Service behaviour

The upstream spec lists `principals` as the request's only member but does not mark it required.
Its sibling Fabric 48, whose only member `workspacesIds` was likewise optional, answered 400
`InvalidInput` on 2026-12-17 (UTC) when sent without it. A request without principals names no
workspaces to assign, so the spec copy and the contract require `principals` with at least one
entry. This operation itself was not sent without it.

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/domains/{domainId}/assignWorkspacesByPrincipals"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[principals].items.members[+groupDetails.groupType]`
- `body.members[principals].items.members[+servicePrincipalDetails.aadAppId]`
- `body.members[principals].items.members[+servicePrincipalProfileDetails.parentPrincipal]`
- `body.members[principals].items.members[+userDetails.userPrincipalName]`
- `body.discriminators`
