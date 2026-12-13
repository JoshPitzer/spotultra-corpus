---
plane: Fabric
spotultra_id: "885"
operation_id: Items_Update_Ontology_Version_(beta)
capability: ontologies/ontology/update-ontology-version
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 885 — Items_Update_Ontology_Version_(beta)

## 1. Labelling a release

After a review, a modeller renames the version captured for it to include the release name and adds a description of the changes.

## 2. Describing an automatic version

A version with `creationSource` `Automatic` has a generic name. The author adds a description saying which edit it precedes.

## 3. Rejected update

A script sends an empty body and gets `InvalidInput`; it resends with the `displayName` it meant to set.
