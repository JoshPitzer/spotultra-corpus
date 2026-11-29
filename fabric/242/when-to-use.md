---
plane: Fabric
spotultra_id: "242"
operation_id: Items_UpdateDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

## Use this when

- You've revised an ontology's entity types or mappings outside the Fabric experience and need to push the new definition into an existing item.
- You're restoring a Digital Twin Builder item's ontology to a previously backed-up definition.
- You're deploying an ontology definition from one workspace to another as part of a promotion or CI/CD process, and the target item already exists.
- You want the item's display metadata to pick up whatever is set in the definition's `.platform` file at the same time the ontology content is replaced.
- You're programmatically overwriting an item's entire ontology model in one call rather than editing it interactively.
- You need to apply a corrected ontology definition after discovering an error in the currently deployed one.
