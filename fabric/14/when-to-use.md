---
plane: Fabric
spotultra_id: "14"
operation_id: Catalog_Search
capability: tenant-inventory-audit/tenant-audit-reads/catalog-search
method: POST
path: /v1/catalog/search
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 14 — Catalog_Search

## Use this when

- You want to find a Fabric item by name when you don't remember which workspace it lives in.
- You need to search across every workspace you have access to at once, rather than browsing workspaces one at a time.
- You're looking for items whose description mentions a particular topic or dataset.
- You want to narrow a search to a specific kind of item, such as reports or lakehouses, using a type filter.
- You need a stable identifier for an item you found by search, so you can look up further details with another Fabric API.
- You want to page through a large set of search results using a continuation token.
