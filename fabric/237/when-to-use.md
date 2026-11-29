---
plane: Fabric
spotultra_id: "237"
operation_id: Items_CreateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/create
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 237 — Items_CreateDigitalTwinBuilder

## Use this when

- You need to start a brand-new digital twin ontology in a workspace and no matching item exists yet.
- You want to create an empty Digital Twin Builder item first and configure the ontology through the Fabric experience afterward.
- You already have a ready-made ontology definition (its definition parts) and want to create the item pre-populated with that content in one call.
- You're setting up a new workspace as part of a project and need to provision its Digital Twin Builder item programmatically.
- You're scripting an environment build-out and want to apply a sensitivity label to the item at the moment it's created.
- You're replicating an existing ontology setup into a new workspace by creating a new item with the same definition content.
