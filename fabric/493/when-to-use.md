---
plane: Fabric
spotultra_id: "493"
operation_id: Items_UpdateMountedDataFactory
capability: data-factory/mounted-data-factory/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 493 — Items_UpdateMountedDataFactory

## Use this when

- You want to rename a mounted data factory item to something more meaningful for your team.
- You need to update the description on a mounted data factory so others in the workspace understand what it's for.
- A mounted data factory's name no longer matches the underlying Azure Data Factory it represents, and the Fabric item should be renamed to match.
- You are standardizing naming conventions across mounted data factory items in a workspace and need to rename one at a time.
- You want to add or refresh explanatory notes on a mounted data factory's description field without touching its underlying definition.
