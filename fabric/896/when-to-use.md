---
plane: Fabric
spotultra_id: "896"
operation_id: Items_Restore_Ontology_Version_(beta)
capability: ontologies/ontology/restore-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}/restore?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 896 — Items_Restore_Ontology_Version_(beta)

## Use this when

- A change to an ontology went wrong and I want to roll back to a saved version.
- I want to return an ontology to the state it had at a release.
- I want to try an older model again after experimenting.
