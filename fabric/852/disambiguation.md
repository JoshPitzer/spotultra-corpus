---
plane: Fabric
spotultra_id: "852"
operation_id: Items_Delete_Ontology_Version_(beta)
capability: ontologies/ontology/delete-ontology-version
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 852 — Items_Delete_Ontology_Version_(beta)

## Commonly confused with

### Fabric 529 — Items_DeleteOntology

fabric/529 deletes the whole Ontology item; this operation deletes one saved version and leaves the ontology in place.

Choose Fabric 529 when: the ontology itself should be removed.

### Fabric 885 — Items_Update_Ontology_Version_(beta)

fabric/885 renames or re-describes a version and keeps it.

Choose Fabric 885 when: you want to keep the version with a better label.

### Fabric 865 — Items_List_Ontology_Versions_(beta)

fabric/865 lists the versions and their IDs.

Choose Fabric 865 when: you do not know which version to delete.

### Fabric 670 — RestorePoints_DeleteRestorePoint

fabric/670 deletes a restore point of a warehouse, a similar concept for a different item type.

Choose Fabric 670 when: you are working with a warehouse.
