---
plane: Fabric
spotultra_id: "226"
operation_id: Items_UpdateDataflowDefinition
capability: dataflows/dataflow-definition/update
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 226 — Items_UpdateDataflowDefinition

## Commonly confused with

### Fabric 220 — Items_GetDataflowDefinition

This sibling reads the Dataflow's current definition rather than replacing it: it returns the existing query metadata, mashup document, and other definition parts, and changes nothing.

Choose Fabric 220 when: the goal is to read back the Dataflow's current definition without changing anything.
Choose this operation when: the goal is to override or replace a Dataflow's existing definition with new content.
