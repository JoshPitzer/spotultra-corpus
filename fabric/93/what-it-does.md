---
plane: Fabric
spotultra_id: "93"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/admin/tags
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 93 — Tags_ListTags

## Operation

GET `/v1/admin/tags` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of all the tenant's tags: the tag objects (tenant-level and domain-level) that exist for tagging Fabric items and workspaces. It is documented under the Admin service surface, at the `/v1/admin/tags` path, and it requires the tenant-wide `Tenant.Read.All` or `Tenant.ReadWrite.All` delegated scope, rather than the narrower tag-specific scope used by the equivalent Core-service listing.

Results are paginated: the caller can pass a `continuationToken` query parameter to retrieve subsequent pages when the tenant has more tags than fit in one response.

## What it returns or changes

The response is an `AdminTagsInfo` object containing a `value` array of `AdminTagInfo` entries, each with an `id` (uuid), a `displayName`, and a `scope`. The `scope` is either a `TenantTagScope` (`type: "Tenant"`) or a `DomainTagScope` (`type: "Domain"` plus a `domainId`). When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page.

## Who can call it and at what scope

The documentation states no separate "Permissions" section naming an explicit administrator-role requirement for this specific operation (unlike the other Admin-service tag operations, which each state the caller must have administrator rights such as Fabric administrator). What is documented is the required delegated scope: `Tenant.Read.All` or `Tenant.ReadWrite.All`, a tenant-wide scope rather than a tag-specific one. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal. A 429 response includes a `Retry-After` header. The documented error condition is `UnknownError`. None stated regarding preview/beta status.
