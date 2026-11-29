---
plane: Fabric
spotultra_id: "490"
operation_id: Items_CreateMountedDataFactory
capability: data-factory/mounted-data-factory/create
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 490 — Items_CreateMountedDataFactory

## Use this when

- You want to mount an existing Azure Data Factory into a Fabric workspace so it can be managed alongside other Fabric items.
- You are onboarding a team's existing Azure Data Factory resources into Fabric and need to create a new mounted data factory item for each one.
- You want to attach a data factory to a specific folder within a workspace, rather than placing it at the workspace root.
- You need to set a description or sensitivity label on the mounted data factory item at the moment it's created.
- You are provisioning a mounted data factory as part of setting up a new workspace and want to supply its public definition, including the Azure Data Factory resource reference, in the same call.
