---
plane: Fabric
spotultra_id: "864"
operation_id: Items_Get_Ontology_Version_(beta)
capability: ontologies/ontology/get-ontology-version
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 864 — Items_Get_Ontology_Version_(beta)

## Commonly confused with

### Fabric 865 — Items_List_Ontology_Versions_(beta)

fabric/865 lists all versions of an ontology with the same metadata.

Choose Fabric 865 when: you do not know the version ID.

### Fabric 532 — Items_GetOntologyDefinition

fabric/532 returns the ontology's current definition content; this operation returns only a version's metadata, never its content.

Choose Fabric 532 when: you need the entity types, properties and relationships.

### Fabric 530 — Items_GetOntology

fabric/530 returns the Ontology item's own properties.

Choose Fabric 530 when: you want the ontology, not one of its versions.

### Fabric 671 — RestorePoints_GetRestorePoint

fabric/671 gets a warehouse restore point, a similar concept for a different item type.

Choose Fabric 671 when: you are working with a warehouse.
