---
plane: Fabric
spotultra_id: "528"
operation_id: Items_CreateOntology
capability: ontologies/ontology/create
method: POST
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 528 — Items_CreateOntology

## Commonly confused with

### Fabric 527 — Items_ListOntologies

This sibling lists the ontologies that already exist in a workspace rather than creating a new one.

Choose Fabric 527 when: you want to see the ontologies already present in a workspace.
Choose this operation when: you need to bring a new ontology into existence.

### Fabric 529 — Items_DeleteOntology

This sibling permanently or soft-deletes an existing ontology, the inverse of this creation.

Choose Fabric 529 when: you need to remove an ontology that already exists.
Choose this operation when: you need to add a new ontology to the workspace.

### Fabric 530 — Items_GetOntology

This sibling retrieves the properties of an existing ontology rather than creating one.

Choose Fabric 530 when: you already have an ontology and want to read its current properties.
Choose this operation when: the ontology doesn't exist yet and needs to be created.

### Fabric 531 — Items_UpdateOntology

This sibling changes the display name or description of an EXISTING ontology rather than creating a NEW one.

Choose Fabric 531 when: you need to rename or re-describe an ontology that already exists.
Choose this operation when: you need to create the ontology in the first place.

### Fabric 532 — Items_GetOntologyDefinition

This sibling retrieves the definition of an existing ontology rather than creating a new item.

Choose Fabric 532 when: you need to read the definition content of an ontology that already exists.
Choose this operation when: you're creating a new ontology, whether empty-shell or with a definition supplied upfront.

### Fabric 533 — Items_UpdateOntologyDefinition

This sibling replaces the definition of an existing ontology rather than creating a new item.

Choose Fabric 533 when: you need to overwrite the definition of an ontology that already exists.
Choose this operation when: you're creating the ontology item itself, optionally with an initial definition.
