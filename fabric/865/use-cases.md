---
plane: Fabric
spotultra_id: "865"
operation_id: Items_List_Ontology_Versions_(beta)
capability: ontologies/ontology/list-ontology-versions
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 865 — Items_List_Ontology_Versions_(beta)

## 1. Rolling back

After a bad definition change, a modeller lists versions with this operation, picks the last one captured before the change and restores it with fabric/896.

## 2. Checking the version limit

Before capturing a version with fabric/897, a script counts the versions across all pages and deletes the oldest with fabric/852 if there are already 50.

## 3. Reviewing change history

A data architect lists versions to see who captured each and whether it was `Manual` or `Automatic`.
