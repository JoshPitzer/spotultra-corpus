---
plane: Fabric
spotultra_id: "242"
operation_id: Items_UpdateDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

## 1. Pushing a revised ontology model into an existing item

A modeling team has redesigned the entity types and relationships for a digital twin outside the Fabric portal and needs the live item to reflect the new design. Updating the item's definition overrides the current ontology content with the revised one in a single call.

## 2. Restoring a known-good ontology after a bad change

A recent edit to an item's ontology introduced errors, and the team has a backed-up copy of the definition from before the change. Updating the definition with the backed-up content restores the item to its previous, working ontology state.

## 3. Promoting an ontology definition between workspaces in a deployment pipeline

A CI/CD pipeline manages a Digital Twin Builder item's ontology as versioned definition files and needs to deploy the latest version to a target workspace's existing item. Calling update-definition with the pipeline's built definition content pushes the new ontology into the target item as part of the release.
