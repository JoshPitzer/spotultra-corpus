---
plane: Fabric
spotultra_id: "452"
operation_id: Items_GetMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 452 — Items_GetMirroredCatalogDefinition

## 1. Auditing exactly which tables are mounted

A data governance reviewer needs to confirm which specific tables from a Dremio Iceberg REST Catalog namespace are mounted into a Mirrored Catalog. Getting the definition returns the decoded `mountedTables` list with each table's fully qualified source scope and name.

## 2. Preparing a definition change

An engineer wants to add a new table to an existing Mirrored Catalog's mirroring configuration. They first get the current definition to see its existing `parts` payload, then modify it before submitting the change through the update-definition operation.

## 3. Backing up a mirroring configuration before a workspace migration

Ahead of moving items between workspaces, a platform team exports each Mirrored Catalog's full definition — source connection, scope, and mounted tables — so it can be recreated identically in the destination workspace.
