---
plane: Fabric
spotultra_id: "446"
operation_id: Items_UpdateMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

## 1. Reapplying an exported definition to a target item

An administrator exported a mirrored Azure Databricks catalog's definition from one workspace and wants that same configuration applied to an existing item in another workspace. Calling update-definition with the exported `definition` payload overwrites the target item's definition to match.

## 2. Restoring a known-good definition after a bad change

A mirrored Azure Databricks catalog's definition was changed and now behaves unexpectedly. The team has a previously saved copy of the working definition and wants to restore it. Calling update-definition with the saved payload replaces the current, broken definition wholesale.

## 3. Pushing a programmatically generated definition update

A deployment pipeline generates a mirrored Azure Databricks catalog's definition content as part of an infrastructure-as-code process and needs to push the newly generated definition to the live item. Calling update-definition with the generated payload applies it directly.
