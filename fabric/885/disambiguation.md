---
plane: Fabric
spotultra_id: "885"
operation_id: Items_Update_Ontology_Version_(beta)
capability: ontologies/ontology/update-ontology-version
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 885 — Items_Update_Ontology_Version_(beta)

## Commonly confused with

### Fabric 531 — Items_UpdateOntology

fabric/531 renames the Ontology item itself; this operation renames one of its versions.

Choose Fabric 531 when: you want to change the ontology's name or description.

### Fabric 533 — Items_UpdateOntologyDefinition

fabric/533 replaces the ontology's current definition; this operation never changes content.

Choose Fabric 533 when: you want to change entity types, properties or relationships.

### Fabric 896 — Items_Restore_Ontology_Version_(beta)

fabric/896 applies a version's snapshot to the ontology.

Choose Fabric 896 when: you want to roll back to the version.

### Fabric 672 — RestorePoints_UpdateRestorePoint

fabric/672 renames a warehouse restore point, a similar concept for a different item type.

Choose Fabric 672 when: you are working with a warehouse.
