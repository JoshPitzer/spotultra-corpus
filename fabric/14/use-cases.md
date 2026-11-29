---
plane: Fabric
spotultra_id: "14"
operation_id: Catalog_Search
capability: tenant-inventory-audit/tenant-audit-reads/catalog-search
method: POST
path: /v1/catalog/search
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 14 — Catalog_Search

## 1. Finding an item without knowing its workspace

A person remembers a report's name but not which workspace it lives in. They search the catalog for the report's display name and get back a list of matching items, each showing which workspace it belongs to.

## 2. Searching by topic across workspaces

An analyst wants to find any lakehouses or reports related to a specific business topic, such as "sales revenue," without visiting every workspace individually. They run a catalog search for the term and review the matching items and their descriptions.

## 3. Narrowing results to one item type

A person only wants reports, not other kinds of Fabric items, in their search results. They add a type filter to their catalog search so only entries of the report type are returned.
