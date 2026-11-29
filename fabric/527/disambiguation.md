---
plane: Fabric
spotultra_id: "527"
operation_id: Items_ListOntologies
capability: ontologies/ontology/list
method: GET
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 527 — Items_ListOntologies

## Commonly confused with

### Fabric 528 — Items_CreateOntology

This sibling creates a new ontology item in the workspace rather than listing existing ones.

Choose Fabric 528 when: you need to bring a new ontology into existence in the workspace.
Choose this operation when: you want to see the ontologies that already exist in the workspace.

### Fabric 529 — Items_DeleteOntology

This sibling removes one specific existing ontology from the workspace rather than listing them.

Choose Fabric 529 when: you need to permanently or soft-delete one identified ontology.
Choose this operation when: you want to view the current set of ontologies, not remove one.

### Fabric 530 — Items_GetOntology

This sibling retrieves the properties of ONE specific ontology, identified by its ID, rather than listing ALL ontologies in the workspace.

Choose Fabric 530 when: you already know an ontology's ID and want just that one ontology's properties.
Choose this operation when: you don't yet know which ontologies exist and need the full workspace listing.

### Fabric 531 — Items_UpdateOntology

This sibling changes the display name or description of one existing ontology rather than listing ontologies.

Choose Fabric 531 when: you need to rename or re-describe one specific ontology.
Choose this operation when: you want to enumerate the ontologies in a workspace, not modify one.

### Fabric 532 — Items_GetOntologyDefinition

This sibling retrieves the full definition payload (entity types, properties, relationships) of one specific ontology, a much more detailed resource than the basic properties this operation returns for many ontologies at once.

Choose Fabric 532 when: you need the detailed content of one ontology's definition.
Choose this operation when: you need the basic list of ontologies in a workspace, not any one ontology's full definition.

### Fabric 533 — Items_UpdateOntologyDefinition

This sibling replaces the full definition payload of one specific ontology rather than listing ontologies.

Choose Fabric 533 when: you need to overwrite one ontology's definition content.
Choose this operation when: you want to see which ontologies exist in the workspace, not change one's definition.
