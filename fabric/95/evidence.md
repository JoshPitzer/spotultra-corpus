---
plane: Fabric
spotultra_id: "95"
operation_id: Tags_BulkCreateTags
capability: tags/tags/create
method: POST
path: /v1/admin/tags/bulkCreateTags
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 95 — Tags_BulkCreateTags

## Spec source

`tools/sources/authoring/tags/actions/tags.json` — the operation located by `"x-spotultra-spotultra-id": "95"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tags/actions/tags.json` (spec record)

Permissions: the caller must have administrator rights such as Fabric administrator. (`paths["/v1/admin/tags/bulkCreateTags"]["post"].description`)
Required Delegated Scopes: `Tenant.ReadWrite.All`. (`paths["/v1/admin/tags/bulkCreateTags"]["post"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/admin/tags/bulkCreateTags"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tags/bulk-create-tags

Create new tags. (Admin service, API version v1.)
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/tags/bulkCreateTags`.
Request body `CreateTagsRequest`: `createTagsRequest` — required array of `CreateTagRequest` (each with a required `displayName`, up to 40 characters); optional `scope` (`TenantTagScope` or `DomainTagScope` with a `domainId`) — if omitted, tags default to tenant scope (the documented example that leaves `scope` out shows this).
Responses: 201 Created with `CreateTagsResponse` (`tags`: array of created `Tag` objects, each with `id`, `displayName`, `scope`). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `UnknownError`, `InvalidInputs` (invalid input was provided), `EntityConflict` (tag display name already exists), `EntityNotFound` (domain ID does not exist).
Three documented examples: creating domain-scoped tags with an explicit domain ID, creating tenant-scoped tags with `scope` omitted, and creating tenant-scoped tags with `scope` explicitly set to `Tenant`.
