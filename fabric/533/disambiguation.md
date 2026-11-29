---
plane: Fabric
spotultra_id: "533"
operation_id: Items_UpdateOntologyDefinition
capability: ontologies/ontology/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 533 — Items_UpdateOntologyDefinition

## Commonly confused with

### Fabric 527 — Items_ListOntologies

This sibling lists ontologies in a workspace rather than updating one's definition.

Choose Fabric 527 when: you need to find which ontology to work with.
Choose this operation when: you already have an ontology and want to replace its definition.

### Fabric 528 — Items_CreateOntology

This sibling creates an ontology rather than updating an existing one's definition.

Choose Fabric 528 when: the ontology doesn't exist yet.
Choose this operation when: the ontology already exists and you want to overwrite its definition.

### Fabric 529 — Items_DeleteOntology

This sibling removes an ontology rather than updating its definition.

Choose Fabric 529 when: you want the ontology gone entirely.
Choose this operation when: you want to keep the ontology but replace its definition content.

### Fabric 530 — Items_GetOntology

This sibling retrieves basic properties (name, description) rather than replacing the definition.

Choose Fabric 530 when: you only need the ontology's basic properties.
Choose this operation when: you need to overwrite the ontology's definition content.

### Fabric 531 — Items_UpdateOntology

This sibling writes changes to the ontology's basic metadata (display name, description) rather than its full definition.

Choose Fabric 531 when: you need to rename or re-describe the ontology.
Choose this operation when: you need to replace the ontology's entity types, properties, and relationships.

### Fabric 532 — Items_GetOntologyDefinition

This sibling reads the current definition without changing it.

Choose Fabric 532 when: you need to retrieve the ontology's current definition content.
Choose this operation when: you need to overwrite the ontology's definition with new content.
