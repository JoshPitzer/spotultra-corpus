---
plane: Fabric
spotultra_id: "94"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/tags
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 94 — Tags_ListTags

## Spec source

`tools/sources/authoring/tags/actions/tags.json` — the operation located by `"x-spotultra-spotultra-id": "94"` on the Fabric plane (the `/v1/tags` path entry).

## Documentation sources

### `tools/sources/authoring/tags/actions/tags.json` (spec record)

Required Delegated Scopes: `Tag.Read.All`. (`paths["/v1/tags"]["get"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/tags"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/tags/list-tags

Returns a list of all the tenant's tags. This page is classified under the **Core** service (not Admin), API version v1.
No "Permissions" section is stated on this page (no administrator-role requirement is documented for this operation).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/tags`, with optional query parameter `continuationToken`.
Response schema is named `Tags`, containing `value` (array of `Tag`), `continuationToken`, `continuationUri`. Each `Tag` has `id`, `displayName`, and `scope` (`TenantTagScope` or `DomainTagScope`, the latter carrying a `domainId`).
Errors: `UnknownError`. A 429 response returns a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tags/list-tags (consulted for comparison with sibling Fabric 93)

This is the separate Admin-service page for `GET /v1/admin/tags`, requiring `Tenant.Read.All` or `Tenant.ReadWrite.All` and returning a differently named response schema (`AdminTagsInfo`/`AdminTagInfo`). See Fabric 93's own evidence.md for the full excerpt; noted here only to support the distinction drawn in this operation's disambiguation.md.
