---
plane: Fabric
spotultra_id: "494"
operation_id: Items_GetMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 494 — Items_GetMountedDataFactoryDefinition

## 1. Confirming which Azure Data Factory a mount points to

A person suspects a mounted data factory item is pointing at the wrong Azure Data Factory resource. They call this operation on the item to retrieve its full definition and inspect the `dataFactoryResourceId`, confirming the subscription, resource group, and factory name it's actually wired to.

## 2. Backing up a mounted data factory's configuration

Before making risky changes elsewhere in a workspace, an administrator wants a backup of a mounted data factory's exact definition so it can be restored if something goes wrong. They call this operation to retrieve and save the current definition payload.

## 3. Replicating a mounted data factory's configuration elsewhere

Someone wants to set up an identical mounted data factory in another workspace. They call this operation to retrieve the source item's full definition, then use that payload as the basis for creating the new mounted data factory.
