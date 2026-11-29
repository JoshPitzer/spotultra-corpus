---
plane: Fabric
spotultra_id: "532"
operation_id: Items_GetOntologyDefinition
capability: ontologies/ontology/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 532 — Items_GetOntologyDefinition

## Commonly confused with

### Fabric 527 — Items_ListOntologies

This sibling lists ontologies in a workspace rather than retrieving one's definition.

Choose Fabric 527 when: you don't yet know which ontology you need and want the workspace's full list.
Choose this operation when: you already have one ontology in mind and need its definition content.

### Fabric 528 — Items_CreateOntology

This sibling creates an ontology rather than reading an existing one's definition.

Choose Fabric 528 when: the ontology doesn't exist yet.
Choose this operation when: the ontology already exists and you need to read its definition.

### Fabric 529 — Items_DeleteOntology

This sibling removes an ontology rather than reading it.

Choose Fabric 529 when: you want the ontology gone.
Choose this operation when: you want to read the ontology's definition content, not delete it.

### Fabric 530 — Items_GetOntology

This sibling retrieves the ontology's basic properties/metadata (name, description, workspace, tags) rather than its full definition payload.

Choose Fabric 530 when: you only need the ontology's name, description, or other basic properties.
Choose this operation when: you need the ontology's actual entity types, properties, and relationships.

### Fabric 531 — Items_UpdateOntology

This sibling writes changes to the ontology's basic metadata (display name, description) rather than reading its definition.

Choose Fabric 531 when: you need to rename or re-describe the ontology.
Choose this operation when: you need to read the ontology's definition content.

### Fabric 533 — Items_UpdateOntologyDefinition

This sibling writes a new definition rather than reading the current one.

Choose Fabric 533 when: you need to overwrite the ontology's definition with new content.
Choose this operation when: you need to read the ontology's current definition, not change it.
