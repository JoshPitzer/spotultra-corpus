---
plane: Fabric
spotultra_id: "852"
operation_id: Items_Delete_Ontology_Version_(beta)
capability: ontologies/ontology/delete-ontology-version
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 852 — Items_Delete_Ontology_Version_(beta)

## Use this when

- An ontology has reached its limit of 50 versions and I need room for a new one.
- A version was captured by mistake or is no longer needed.
- I want to clean up old snapshots of an ontology.
