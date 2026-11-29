---
plane: Fabric
spotultra_id: "230"
operation_id: Items_CreateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/create
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 230 — Items_CreateDigitalTwinBuilderFlow

## Use this when

- I need a new flow item to run mapping or contextualization operations for a specific Digital Twin Builder ontology.
- I want to stand up an empty flow now, referencing an existing Digital Twin Builder item, and configure its pipeline logic later.
- I already have a complete flow definition prepared and want to create the item and its pipeline logic in one call.
- I want to set a description on the new flow at the time it's created, so its purpose is documented from the start.
- I need to apply a sensitivity label to a Digital Twin Builder Flow as soon as it's created.
- I'm provisioning a workspace and need to create the Digital Twin Builder Flow items it will use before wiring up schedules.
