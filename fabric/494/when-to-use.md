---
plane: Fabric
spotultra_id: "494"
operation_id: Items_GetMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 494 — Items_GetMountedDataFactoryDefinition

## Use this when

- You need to see which Azure Data Factory (subscription, resource group, and factory name) a mounted data factory item actually points to.
- You are copying or cloning a mounted data factory's configuration and need its full definition, not just its display name and description.
- You want to verify the underlying resource reference of a mounted data factory before making changes to it.
- You are backing up a mounted data factory's definition so it can be recreated or restored later.
- You are troubleshooting why a mounted data factory behaves unexpectedly and need to confirm exactly which Azure Data Factory resource it's wired to.
