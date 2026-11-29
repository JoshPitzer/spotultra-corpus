---
plane: Fabric
spotultra_id: "448"
operation_id: Items_CreateMirroredCatalog
capability: mirroring/mirrored-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 448 — Items_CreateMirroredCatalog

## 1. Onboarding a Dremio catalog into Fabric

A data platform team has finance data governed in Dremio and wants finance analysts to query it from Fabric without moving the data. They create a Mirrored Catalog that points at the Dremio Iceberg REST Catalog connection, scoped to the Accounting namespace, mounting the specific tax and receivables tables analysts need.

## 2. Bringing external Iceberg tables into a workspace folder

An engineering team keeps its curated Iceberg tables in a dedicated folder structure inside a large shared workspace. They create the Mirrored Catalog with `folderId` set to their team's folder so the mirrored item lands alongside their other assets rather than at the workspace root.

## 3. Standing up a queryable mirror with minimal setup

An analyst wants to query Iceberg REST Catalog data via T-SQL or Power BI without building a separate ingestion pipeline. Creating a Mirrored Catalog with a definition pointing at the source connection and desired tables produces an item that also gets an auto-provisioned SQL analytics endpoint, ready to query.
