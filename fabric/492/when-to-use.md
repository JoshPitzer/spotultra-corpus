---
plane: Fabric
spotultra_id: "492"
operation_id: Items_GetMountedDataFactory
capability: data-factory/mounted-data-factory/get
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 492 — Items_GetMountedDataFactory

## Use this when

- You already know a mounted data factory's item ID and want to check its current display name, description, or sensitivity label.
- You need to confirm a specific mounted data factory still exists in a workspace before performing another action on it.
- You want to verify the folder a particular mounted data factory currently lives in.
- You want the default identity or tags configured on one specific mounted data factory.
- You are refreshing the state of a single mounted data factory you're already tracking, without pulling the entire workspace listing.
