---
plane: Fabric
spotultra_id: "495"
operation_id: Items_UpdateMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 495 — Items_UpdateMountedDataFactoryDefinition

## 1. Repointing a mount after an Azure resource move

An organization moves its Azure Data Factory to a new resource group as part of a cloud reorganization. To keep the Fabric mount working, someone calls this operation with a new definition pointing at the updated `dataFactoryResourceId`.

## 2. Correcting a mount created with the wrong resource

A mounted data factory was created pointing at the wrong Azure Data Factory by mistake. Rather than deleting and recreating the item, the caller calls this operation with the corrected definition, so any references to the Fabric item's ID elsewhere remain valid.

## 3. Restoring a mounted data factory's definition from backup

After an unwanted change, an administrator wants to restore a mounted data factory to a previously saved definition. They call this operation, supplying the saved definition payload to replace the current one.
