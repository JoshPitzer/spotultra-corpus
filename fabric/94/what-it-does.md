---
plane: Fabric
spotultra_id: "94"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/tags
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 94 — Tags_ListTags

## Operation

GET `/v1/tags` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of all the tenant's tags: the tag objects (tenant-level and domain-level) that exist for tagging Fabric items and workspaces. It is documented under the Core service surface, at the plain `/v1/tags` path (not under `/v1/admin/`), and it requires only the `Tag.Read.All` delegated scope rather than a tenant-wide administrative scope.

Results are paginated: the caller can pass a `continuationToken` query parameter to retrieve subsequent pages when the tenant has more tags than fit in one response.

## What it returns or changes

The response is a `Tags` object containing a `value` array of `Tag` entries, each with an `id` (uuid), a `displayName`, and a `scope`. The `scope` is either a `TenantTagScope` (`type: "Tenant"`) or a `DomainTagScope` (`type: "Domain"` plus a `domainId`). When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page.

## Who can call it and at what scope

No administrator-role requirement is stated for this operation; the documentation lists only the required delegated scope, `Tag.Read.All`, with no separate "Permissions" section naming a Fabric-administrator or workspace-role requirement. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal. A 429 response includes a `Retry-After` header. The documented error condition is `UnknownError`. None stated regarding preview/beta status.
