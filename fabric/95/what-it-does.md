---
plane: Fabric
spotultra_id: "95"
operation_id: Tags_BulkCreateTags
capability: tags/tags/create
method: POST
path: /v1/admin/tags/bulkCreateTags
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 95 — Tags_BulkCreateTags

## Operation

POST `/v1/admin/tags/bulkCreateTags` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates one or more brand-new tags in a single call. The caller supplies an array of tag display names (each up to 40 characters) and, optionally, a scope indicating whether the new tags belong to the whole tenant or to a specific domain (identified by a domain ID); if no scope is supplied, the tags are created at the tenant level.

This is a tenant-admin operation: its path is under `/v1/admin/` and it requires administrator rights. It creates new tag objects that do not previously exist; it does not modify or attach existing tags.

## What it returns or changes

On success the response is 201 Created with a `CreateTagsResponse` containing a `tags` array — the newly created tags, each with its generated `id`, its `displayName`, and its `scope` (`Tenant` or `Domain` with the given `domainId`). This creates new tag objects available tenant-wide (or within the given domain) for later use with tag-apply operations; it does not itself attach any tag to an item or workspace.

## Who can call it and at what scope

This is a tenant-admin operation: the created tags are available tenant-wide (or domain-wide), not scoped to the caller's own workspace access. The caller must have administrator rights such as Fabric administrator. The required delegated scope is `Tenant.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal. A 429 response includes a `Retry-After` header. Documented error conditions include `InvalidInputs` (invalid input was provided), `EntityConflict` (a tag with that display name already exists), and `EntityNotFound` (the supplied domain ID does not exist). Each tag's display name is limited to 40 characters.
