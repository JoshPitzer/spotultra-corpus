---
plane: Fabric
spotultra_id: "896"
operation_id: Items_Restore_Ontology_Version_(beta)
capability: ontologies/ontology/restore-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}/restore?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 896 — Items_Restore_Ontology_Version_(beta)

## Commonly confused with

### Fabric 533 — Items_UpdateOntologyDefinition

fabric/533 replaces the definition with parts you supply; this operation replaces it with a saved version's snapshot.

Choose Fabric 533 when: you have the definition content yourself.

### Fabric 897 — Items_Create_Ontology_Version_(beta)

fabric/897 saves the current definition as a new version; this operation goes the other way.

Choose Fabric 897 when: you want to capture the current state.

### Fabric 673 — RestorePoints_RestoreToRestorePoint

fabric/673 restores a warehouse to a restore point, a similar concept for a different item type.

Choose Fabric 673 when: you are working with a warehouse.

### Fabric 574 — Workspaces_RestoreWorkspace

fabric/574 restores a deleted workspace, not an item's definition.

Choose Fabric 574 when: a workspace was deleted.
