---
plane: Fabric
spotultra_id: "897"
operation_id: Items_Create_Ontology_Version_(beta)
capability: ontologies/ontology/create-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 897 — Items_Create_Ontology_Version_(beta)

## 1. Snapshot before an edit

Before replacing the definition with fabric/533, a pipeline captures the current state with this operation, named after the change ticket. If the change fails review, fabric/896 restores it.

## 2. Release checkpoint

After sign-off, a modeller creates a version named for the release with a description of what it contains, and later finds it with fabric/865.

## 3. Hitting the limit

A nightly job gets `ItemVersionLimitExceeded`. It lists versions with fabric/865, deletes the oldest with fabric/852 and tries again.
