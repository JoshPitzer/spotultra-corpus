---
plane: Fabric
spotultra_id: "530"
operation_id: Items_GetOntology
capability: ontologies/ontology/get
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 530 — Items_GetOntology

## Commonly confused with

### Fabric 527 — Items_ListOntologies

This sibling lists ALL ontologies in a workspace rather than retrieving the properties of ONE ontology you already know the ID of.

Choose Fabric 527 when: you don't yet know which ontologies exist and need the full workspace listing.
Choose this operation when: you already know an ontology's ID and want just that one ontology's properties.

### Fabric 528 — Items_CreateOntology

This sibling creates a new ontology rather than retrieving an existing one.

Choose Fabric 528 when: the ontology doesn't exist yet and needs to be created.
Choose this operation when: the ontology already exists and you want to read its properties.

### Fabric 529 — Items_DeleteOntology

This sibling removes an ontology rather than reading it.

Choose Fabric 529 when: you want the ontology gone from the workspace.
Choose this operation when: you want to inspect the ontology's current properties, not remove it.

### Fabric 531 — Items_UpdateOntology

This sibling modifies an ontology's display name or description rather than only reading them.

Choose Fabric 531 when: you need to change the ontology's name or description.
Choose this operation when: you only need to view the ontology's current properties, not change them.

### Fabric 532 — Items_GetOntologyDefinition

This sibling retrieves the ontology's DEFINITION payload (entity types, properties, relationships) specifically, a different, more detailed resource than this operation's basic properties.

Choose Fabric 532 when: you need the detailed content of the ontology's definition.
Choose this operation when: you only need the ontology's basic properties — name, description, workspace, tags, sensitivity label.

### Fabric 533 — Items_UpdateOntologyDefinition

This sibling writes changes to the ontology's definition rather than reading basic properties.

Choose Fabric 533 when: you need to overwrite the ontology's definition content.
Choose this operation when: you only need to read the ontology's current basic properties.
