---
plane: Fabric
spotultra_id: "14"
operation_id: Catalog_Search
capability: tenant-inventory-audit/tenant-audit-reads/catalog-search
method: POST
path: /v1/catalog/search
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 14 — Catalog_Search

## Operation

POST `/v1/catalog/search` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation searches the OneLake catalog for Fabric items across workspaces, returning lightweight discovery metadata for each matching entry rather than the underlying data or item content itself. It supports cross-workspace search over catalog metadata, so a single call can surface matching items regardless of which workspace they live in.

The caller supplies a text query that is matched against an item's display name, its containing workspace's display name, and its description. Results can be narrowed with a filter expression — currently by entry type, using `eq`, `ne`, `or`, and parentheses for grouping — and the number of results per page is controlled with `pageSize` (between 1 and 1000). A returned continuation token lets the caller retrieve further pages of the same search.

Each result includes a stable identifier and a hierarchy showing the containing workspace, intended to be used with other Fabric APIs to retrieve further detail or take a supported action on the item. This API is currently in Preview, and search coverage currently excludes Dashboard and Dataflow (Gen1 and Gen2) item types.

## What it returns or changes

The response returns `value`, an array of catalog entries, plus a `continuationToken` for paging. Each entry carries `id`, `type` (the Fabric item type), `catalogEntryType`, `displayName`, `description`, and a `hierarchy` object naming the containing workspace's `id` and `displayName`. Notable request parameters: `search` (the text query), `filter` (narrows by entry type), `pageSize` (results per page, 1–1000), and `continuationToken` (resumes a prior search).

## Who can call it and at what scope

Results are filtered to entries the calling principal is authorized to access — this operation is caller-scoped, not tenant-wide: it does not return catalog entries the caller cannot otherwise reach. The required delegated scope is Catalog.Read.All. Both user identities and service principal/managed identities are supported. Catalog entries are for metadata discovery only and do not by themselves grant access to underlying data or item content.

## Limitations

Search is currently scoped to specific Fabric item types; Dashboard, Dataflow (Gen1), and Dataflow (Gen2) are not supported. This API is currently in Preview. No rate limit is stated beyond the documented 429 response for exceeding the service's rate limit.
