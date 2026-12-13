---
plane: Fabric
spotultra_id: "897"
operation_id: Items_Create_Ontology_Version_(beta)
capability: ontologies/ontology/create-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 897 — Items_Create_Ontology_Version_(beta)

## Use this when

- I am about to change an ontology and want a snapshot to roll back to.
- I want to mark a reviewed state of an ontology as a release.
- I want to save checkpoints of an ontology from an automated pipeline.
