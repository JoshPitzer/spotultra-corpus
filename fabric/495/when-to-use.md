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

- A deployment sends the stored definition of a mounted data factory again.
- You want the mounted data factory's platform metadata refreshed from a supplied `.platform` file at the same time its definition is sent.
