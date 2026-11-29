---
plane: Fabric
spotultra_id: "57"
operation_id: Domains_ListDomainWorkspaces
capability: domains/domain-workspaces/list-workspaces
method: GET
path: /v1/admin/domains/{domainId}/workspaces
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 57 — Domains_ListDomainWorkspaces

## Spec source

`tools/sources/authoring/domains/actions/domain-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "57"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domain-workspaces.json` (spec record)

Permissions: the caller must be a Fabric administrator. (`paths["/v1/admin/domains/{domainId}/workspaces"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}/workspaces"]["get"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/admin/domains/{domainId}/workspaces"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/list-domain-workspaces

Returns a list of the workspaces assigned to the specified domain. This API supports pagination.
Microsoft Entra supported identities: User — Yes. Service principal and managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/domains/{domainId}/workspaces`, with an optional `continuationToken` query parameter for retrieving the next page of results.
URI parameters: `domainId` (path, required, string uuid) identifies the domain; `continuationToken` (query, optional, string) carries the token used to fetch the following page of results.
Response schema (200 OK, DomainWorkspaces): `value` — array of DomainWorkspace objects (`id` string uuid, `displayName` string), `continuationToken` — string, the token for the next result set batch (removed from the response when there are no more records), `continuationUri` — string, the URI of the next result set batch (removed from the response when there are no more records).
Sample response:
The body is an object with an optional `value` array whose entries always carry `id` (string, uuid) and `displayName` (string), next to optional `continuationToken` and `continuationUri` strings.
Responses: 200 OK — DomainWorkspaces. 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error code UnknownError.
