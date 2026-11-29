---
plane: Fabric
spotultra_id: "495"
operation_id: Items_UpdateMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 495 — Items_UpdateMountedDataFactoryDefinition

## Use this when

- The Azure Data Factory that a mounted data factory item points to has moved to a different subscription, resource group, or factory name, and the item needs to be repointed.
- You need to swap out which Azure Data Factory a mount references, without deleting and recreating the Fabric item.
- You are restoring a mounted data factory's definition from a previously saved backup.
- You want the mounted data factory's platform metadata refreshed from a supplied `.platform` file at the same time its definition is replaced.
- You are correcting a mounted data factory that was created pointing at the wrong Azure Data Factory resource.
