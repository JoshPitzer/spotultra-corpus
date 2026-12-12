---
plane: Fabric
spotultra_id: "897"
operation_id: Items_Create_Ontology_Version_(beta)
capability: ontologies/ontology/create-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 897 — Items_Create_Ontology_Version_(beta)

## Commonly confused with

### Fabric 528 — Items_CreateOntology

fabric/528 creates a new Ontology item; this operation saves a version of an existing one.

Choose Fabric 528 when: the ontology does not exist yet.

### Fabric 532 — Items_GetOntologyDefinition

fabric/532 exports the current definition to the caller; this operation keeps a snapshot in the service.

Choose Fabric 532 when: you want the definition content yourself, for example in source control.

### Fabric 896 — Items_Restore_Ontology_Version_(beta)

fabric/896 applies a saved version to the ontology.

Choose Fabric 896 when: you want to roll back.

### Fabric 669 — RestorePoints_CreateRestorePoint

fabric/669 creates a warehouse restore point, a similar concept for a different item type.

Choose Fabric 669 when: you are working with a warehouse.
