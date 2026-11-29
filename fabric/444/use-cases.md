---
plane: Fabric
spotultra_id: "444"
operation_id: Items_GetMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

## 1. Exporting a mirrored catalog's configuration for reuse

An administrator wants to replicate a mirrored Azure Databricks catalog's exact configuration in another workspace. Retrieving the item's definition returns the parts payload that can later be supplied to a create request's `definition` field.

## 2. Reading the current definition before making a change

An engineer is about to overwrite a mirrored Azure Databricks catalog's definition and wants to capture the current definition first, as a backup or a diff baseline. Calling get-definition returns exactly that current state.

## 3. Auditing a mirrored catalog's underlying configuration

A platform team investigating unexpected mirroring behavior wants to see the raw definition parts behind a specific mirrored Azure Databricks catalog rather than only its summary properties. Retrieving the definition exposes the full configuration content for inspection.
