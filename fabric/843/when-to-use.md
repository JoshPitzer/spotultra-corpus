---
plane: Fabric
spotultra_id: "843"
operation_id: Activations_QueryActivations
capability: reflexes/reflex/query-activations
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/queryActivations
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 843 — Activations_QueryActivations

## Use this when

- I want to see when a Reflex rule fired and what data triggered it.
- I want to count or summarise activations of a Reflex over a time window.
- I need to discover which activation tables a Reflex has and their columns.
- I am building a report or alert review that reads Reflex activation history programmatically.
