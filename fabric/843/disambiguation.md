---
plane: Fabric
spotultra_id: "843"
operation_id: Activations_QueryActivations
capability: reflexes/reflex/query-activations
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/queryActivations
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 843 — Activations_QueryActivations

## Commonly confused with

### Fabric 562 — Items_GetReflex

fabric/562 returns the Reflex item's properties, not its activation records.

Choose Fabric 562 when: you need the Reflex item's name, description or ids.

### Fabric 564 — Items_GetReflexDefinition

fabric/564 returns the Reflex definition (its rules and configuration), not the history of when rules fired.

Choose Fabric 564 when: you need to see or export how the Reflex is configured.

### Fabric 219 — QueryExecution_ExecuteQuery

fabric/219 runs a query against a dataflow, not against Reflex activation records.

Choose Fabric 219 when: you want to query data through a dataflow.
