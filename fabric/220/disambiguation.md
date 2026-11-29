---
plane: Fabric
spotultra_id: "220"
operation_id: Items_GetDataflowDefinition
capability: dataflows/dataflow-definition/get
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 220 — Items_GetDataflowDefinition

## Commonly confused with

### Fabric 226 — Items_UpdateDataflowDefinition

This sibling replaces the Dataflow's definition rather than retrieving it: it overwrites the query metadata, mashup document, and other definition parts with a new set supplied in the request body, and it does not affect the dataflow's sensitivity label either.

Choose Fabric 226 when: the goal is to override or replace a Dataflow's existing definition with new content.
Choose this operation when: the goal is to read back the Dataflow's current definition without changing anything.
