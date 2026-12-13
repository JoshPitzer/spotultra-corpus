---
plane: Fabric
spotultra_id: "864"
operation_id: Items_Get_Ontology_Version_(beta)
capability: ontologies/ontology/get-ontology-version
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 864 — Items_Get_Ontology_Version_(beta)

## 1. Checking before a restore

Before restoring with fabric/896, an engineer reads the version with this operation to confirm its `displayName` and `createdDateTime` match the snapshot they mean.

## 2. Tracing a version's author

A reviewer sees an unexpected version in fabric/865's list and reads it with this operation to see `createdBy` and whether `creationSource` is `Automatic`.

## 3. Confirming a rename

After renaming a version with fabric/885, a script reads it back to check the new `displayName`.
