---
plane: Fabric
spotultra_id: "530"
operation_id: Items_GetOntology
capability: ontologies/ontology/get
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 530 — Items_GetOntology

## Use this when

- You already know an ontology's ID and want to check its current display name and description.
- You want to confirm which workspace or folder a specific ontology lives in.
- You need to check whether an ontology carries a sensitivity label or any applied tags.
- You want to confirm an ontology still exists before performing a follow-up action on it.
- A service principal running an automated workflow needs to fetch a single ontology's current properties by ID.
