---
plane: Fabric
spotultra_id: "531"
operation_id: Items_UpdateOntology
capability: ontologies/ontology/update
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 531 — Items_UpdateOntology

## Commonly confused with

### Fabric 527 — Items_ListOntologies

This sibling lists ontologies in a workspace rather than updating one.

Choose Fabric 527 when: you want to see the ontologies in a workspace before deciding what to change.
Choose this operation when: you already know which ontology to update and what to change.

### Fabric 528 — Items_CreateOntology

This sibling creates a NEW ontology rather than modifying an EXISTING one.

Choose Fabric 528 when: the ontology doesn't exist yet and needs to be created.
Choose this operation when: the ontology already exists and you need to change its name or description.

### Fabric 529 — Items_DeleteOntology

This sibling removes an ontology rather than modifying it.

Choose Fabric 529 when: you want the ontology gone entirely.
Choose this operation when: you want to keep the ontology but change its name or description.

### Fabric 530 — Items_GetOntology

This sibling reads an ontology's properties rather than changing them.

Choose Fabric 530 when: you only need to view the ontology's current name or description.
Choose this operation when: you need to actually change the ontology's name or description.

### Fabric 532 — Items_GetOntologyDefinition

This sibling retrieves the definition payload (entity types, properties, relationships) rather than updating the ontology's basic metadata. This operation's request body carries only `displayName` and `description`, with no field for the definition at all.

Choose Fabric 532 when: you need to read the ontology's definition content.
Choose this operation when: you need to change the ontology's display name or description, not its definition.

### Fabric 533 — Items_UpdateOntologyDefinition

This sibling replaces the definition payload (entity types, properties, relationships) rather than the basic metadata this operation covers.

Choose Fabric 533 when: you need to overwrite the ontology's definition content.
Choose this operation when: you need to change the ontology's display name or description, not its definition.
