---
plane: Fabric
spotultra_id: "215"
operation_id: Items_CreateDataflow
capability: dataflows/dataflows/create
method: POST
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 215 — Items_CreateDataflow

## Use this when

- You want to create a brand-new, empty Dataflow item in a Fabric workspace to build out later.
- You need to create a Dataflow item that's already populated with a full public definition — its queries and transformations.
- You want to create a dataflow inside a specific folder rather than at the workspace root.
- You need a newly created dataflow to carry a specific sensitivity label from the moment it's created.
- You're provisioning a new data prep asset as part of setting up a Fabric workspace.
