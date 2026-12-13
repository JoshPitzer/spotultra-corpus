---
plane: Fabric
spotultra_id: "865"
operation_id: Items_List_Ontology_Versions_(beta)
capability: ontologies/ontology/list-ontology-versions
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 865 — Items_List_Ontology_Versions_(beta)

## Commonly confused with

### Fabric 864 — Items_Get_Ontology_Version_(beta)

fabric/864 returns one version by ID.

Choose Fabric 864 when: you already know the version ID.

### Fabric 527 — Items_ListOntologies

fabric/527 lists the Ontology items in a workspace, not the versions of one ontology.

Choose Fabric 527 when: you need to find the ontology first.

### Fabric 668 — RestorePoints_ListRestorePoints

fabric/668 lists restore points of a warehouse, a similar concept for a different item type.

Choose Fabric 668 when: you are working with a warehouse.

### Fabric 482 — Endpoint_ListMLModelEndpointVersions

fabric/482 lists the versions of an ML model's endpoint, which are model versions served for scoring, not definition snapshots.

Choose Fabric 482 when: you are working with an ML model.
