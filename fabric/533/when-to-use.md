---
plane: Fabric
spotultra_id: "533"
operation_id: Items_UpdateOntologyDefinition
capability: ontologies/ontology/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 533 — Items_UpdateOntologyDefinition

## Use this when

- You need to replace an ontology's entity types, properties, and relationships with a new definition.
- You've revised an ontology offline and want to push the new definition into the existing item.
- You want to update the ontology's `.platform`-file metadata at the same time you replace its definition.
- You need to overwrite an ontology's definition without affecting its display name, description, or sensitivity label.
- An automated deployment pipeline needs to push a new ontology definition version into a workspace.
