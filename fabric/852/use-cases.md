---
plane: Fabric
spotultra_id: "852"
operation_id: Items_Delete_Ontology_Version_(beta)
capability: ontologies/ontology/delete-ontology-version
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 852 — Items_Delete_Ontology_Version_(beta)

## 1. Making room for a new version

Creating a version with fabric/897 fails with `ItemVersionLimitExceeded`. The modeller lists versions with fabric/865, which returns the newest first, picks the oldest one at the end and deletes it with this operation, then creates the new version.

## 2. Removing a mistaken snapshot

A version was captured before a large edit was finished. The author deletes it with this operation and captures a new one when the edit is complete.

## 3. Retention clean-up

A script keeps only the last ten versions of each ontology: it lists them with fabric/865 and deletes the rest with this operation.
