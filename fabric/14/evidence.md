---
plane: Fabric
spotultra_id: "14"
operation_id: Catalog_Search
capability: tenant-inventory-audit/tenant-audit-reads/catalog-search
method: POST
path: /v1/catalog/search
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 14 — Catalog_Search

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` — the operation located by `"x-spotultra-spotultra-id": "14"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` (spec record)

The Catalog Search API enables programmatic discovery of OneLake catalog entries across workspaces. It supports cross-workspace search over catalog metadata and returns results filtered to entries the calling principal is authorized to access. Search results include stable identifiers that are intended to be used with complementary Fabric APIs to retrieve additional details or perform supported actions. (`paths["/v1/catalog/search"]["post"].summary`)
Note: catalog search is currently in Preview. (`paths["/v1/catalog/search"]["post"].description`)
A CatalogEntry is a discoverable metadata representation of a Microsoft Fabric entity, currently scoped to workspace items. Catalog entries are intended for metadata discovery only and do not grant access to underlying data or item content. (`paths["/v1/catalog/search"]["post"].description`)
Required Delegated Scopes: Catalog.Read.All. (`paths["/v1/catalog/search"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/catalog/search

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Limitations: the search functionality is currently scoped to specific Fabric item types; the following item types are not supported: Dashboard, Dataflow (Gen1), Dataflow (Gen2).
Interface: `POST https://api.fabric.microsoft.com/v1/catalog/search`.
Request body (`CatalogQueryRequest`): `search` (text query, searches across display name, workspace display name, and description of the CatalogEntry), `pageSize` (integer, 1–1000), `filter` (supports `eq`, `ne`, `or`, and parentheses for grouping, currently filtering by entry type), and `continuationToken` (for paging).
Response (`CatalogQueryResponse`) returns `value` (an array of catalog entries) and `continuationToken`.
Each catalog entry (`ItemCatalogEntry`) carries `id`, `type`, `catalogEntryType`, `displayName`, `description`, and `hierarchy` (the containing workspace's `id` and `displayName`).
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include Unauthorized (missing or invalid authentication) and Internal Server Error.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/catalog/search"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[id].always_present`
- `response.variants[200].members[value].items.members[+hierarchy.item.id]`
- `response.variants[200].members[value].items.members[+hierarchy.item.type]`
- `response.variants[200].members[value].items.members[+hierarchy.object.displayName]`
- `response.variants[200].members[value].items.members[+hierarchy.object.id]`
- `response.variants[200].members[value].items.members[+hierarchy.object.type]`
- `response.variants[200].discriminators[value[].catalogEntryType].branches[FabricItem].members[+"value[].id"]`
- `response.variants[200].discriminators[value[].catalogEntryType].branches[FabricItem].required[+"value[].id"]`
- `response.variants[200].discriminators[value[].catalogEntryType].branches[Workspace].members[+"value[].id"]`
- `response.variants[200].discriminators[value[].catalogEntryType].branches[Workspace].required[+"value[].id"]`
- `response.variants[200].discriminators[value[].catalogEntryType].branches[+Object]`

## HTTP transport

Send only the continuation token in the body when asking for the next page. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/fabric/core/catalog/search).
