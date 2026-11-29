---
plane: Fabric
spotultra_id: "560"
operation_id: Items_CreateReflex
capability: reflexes/reflex/create
method: POST
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 560 — Items_CreateReflex

## Use this when

- You need to set up a new Data Activator (Reflex) item in a workspace so it can be configured to monitor data and trigger actions.
- You're provisioning a Reflex item for a specific business process or monitoring scenario and need to give it a display name and description at creation time.
- You want the new Reflex item placed in a specific folder rather than the workspace root.
- You're creating a Reflex item and already have its full definition content (data sources, rules, actions) ready to attach at creation time.
- You need the new item created with a specific sensitivity label applied from the start.
