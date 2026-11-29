---
plane: Fabric
spotultra_id: "93"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/admin/tags
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 93 — Tags_ListTags

## Spec source

`tools/sources/authoring/tags/actions/tags.json` — the operation located by `"x-spotultra-spotultra-id": "93"` on the Fabric plane (the `/v1/admin/tags` path entry).

## Documentation sources

### `tools/sources/authoring/tags/actions/tags.json` (spec record)

No "Permissions" section is stated on this page (unlike the other Admin-service tag operations such as Bulk Create Tags, Update Tag, and Delete Tag, which each explicitly state "The caller must have administrator rights such as Fabric administrator" (`paths["/v1/admin/tags/bulkCreateTags"]["post"].description`) — this List Tags admin page states no such prose requirement, only the tenant-level scope).
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/admin/tags"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tags/list-tags

Returns a list of all the tenant's tags. This page is classified under the **Admin** service (not Core), API version v1.
Required Delegated Scopes: `Tenant.Read.All` or `Tenant.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/tags`, with optional query parameter `continuationToken`.
Response schema is named `AdminTagsInfo`, containing `value` (array of `AdminTagInfo`), `continuationToken`, `continuationUri`. Each `AdminTagInfo` has `id`, `displayName`, and `scope` (`TenantTagScope` or `DomainTagScope`, the latter carrying a `domainId`) — structurally the same fields as the Core `Tag` type, but named differently.
Errors: `UnknownError`. A 429 response returns a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/tags/list-tags (consulted for comparison with sibling Fabric 94)

This is the separate Core-service page for `GET /v1/tags`, requiring only `Tag.Read.All` and returning a differently named response schema (`Tags`/`Tag`). See Fabric 94's own evidence.md for the full excerpt; noted here only to support the distinction drawn in this operation's disambiguation.md.
