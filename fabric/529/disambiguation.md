---
plane: Fabric
spotultra_id: "529"
operation_id: Items_DeleteOntology
capability: ontologies/ontology/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 529 — Items_DeleteOntology

## Commonly confused with

### Fabric 527 — Items_ListOntologies

This sibling lists the ontologies in a workspace rather than deleting one.

Choose Fabric 527 when: you want to see which ontologies exist before deciding whether to remove any.
Choose this operation when: you already know which ontology to remove and want it gone.

### Fabric 528 — Items_CreateOntology

This sibling creates a new ontology, the inverse of this delete.

Choose Fabric 528 when: you need to add a new ontology to the workspace.
Choose this operation when: you need to remove an existing ontology.

### Fabric 530 — Items_GetOntology

This sibling reads an ontology's properties rather than deleting it.

Choose Fabric 530 when: you want to inspect an ontology's current properties.
Choose this operation when: you want that ontology removed from the workspace.

### Fabric 531 — Items_UpdateOntology

This sibling modifies an ontology's display name or description in place rather than permanently removing it.

Choose Fabric 531 when: you want to keep the ontology but change its name or description.
Choose this operation when: you want the ontology gone, not modified.

### Fabric 532 — Items_GetOntologyDefinition

This sibling retrieves the definition payload of an ontology rather than deleting the item.

Choose Fabric 532 when: you need to read an ontology's definition content before deciding what to do with it.
Choose this operation when: you've already decided to remove the ontology.

### Fabric 533 — Items_UpdateOntologyDefinition

This sibling replaces the definition payload of an ontology rather than deleting the item.

Choose Fabric 533 when: you want to keep the ontology but overwrite its definition content.
Choose this operation when: you want the ontology item itself removed.
