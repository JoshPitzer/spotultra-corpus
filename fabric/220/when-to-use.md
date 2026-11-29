---
plane: Fabric
spotultra_id: "220"
operation_id: Items_GetDataflowDefinition
capability: dataflows/dataflow-definition/get
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 220 — Items_GetDataflowDefinition

## Use this when

- You want to inspect the query logic and mashup document behind a specific Dataflow.
- You need to export a Dataflow's definition so it can be reviewed, versioned, or stored elsewhere.
- You're preparing to copy a Dataflow's logic into another workspace and need its full definition first.
- You want to confirm what queries, transforms, and connections a Dataflow's definition currently contains before making changes.
- You need the raw definition parts (query metadata, mashup document, mapping data flow files) for a Dataflow as part of a CI/CD or source-control workflow.
- You're auditing a Dataflow's structure and need to see exactly what its definition holds, independent of its sensitivity label.
