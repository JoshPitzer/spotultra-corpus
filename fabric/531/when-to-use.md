---
plane: Fabric
spotultra_id: "531"
operation_id: Items_UpdateOntology
capability: ontologies/ontology/update
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 531 — Items_UpdateOntology

## Use this when

- You need to rename an existing ontology to a new display name.
- You need to change or correct an existing ontology's description.
- You want to update both the display name and description of an ontology in one call.
- You're standardizing naming conventions across ontologies and need to rename them individually.
- A service principal running an automated maintenance task needs to update an ontology's name or description.
