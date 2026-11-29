---
plane: Fabric
spotultra_id: "440"
operation_id: Items_CreateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

## 1. Onboarding an Azure Databricks Unity Catalog into Fabric

A data platform team has a catalog registered in Azure Databricks Unity Catalog and wants to make it queryable from Fabric without copying the underlying data. Creating a Mirrored Azure Databricks Catalog item with a `creationPayload` naming the catalog and the Databricks workspace connection sets up the mirror.

## 2. Selectively mirroring only certain schemas

A team only wants specific schemas and tables from a large Databricks catalog exposed in Fabric, not the entire catalog. Creating the item with `mirroringMode` set to `Partial` establishes a mirrored catalog that starts with nothing synced until schemas and tables are explicitly selected.

## 3. Recreating a mirrored catalog configuration from an exported definition

An administrator has an exported definition payload describing a mirrored Azure Databricks catalog's configuration (perhaps from another workspace) and wants to stand up an equivalent item. Creating the item with the `definition` field instead of `creationPayload` reproduces that configuration in the target workspace.
