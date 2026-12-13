---
plane: Fabric
spotultra_id: "896"
operation_id: Items_Restore_Ontology_Version_(beta)
capability: ontologies/ontology/restore-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}/restore?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 896 — Items_Restore_Ontology_Version_(beta)

## 1. Rolling back a bad change

A modeller finds that an edit broke relationships. They capture the current state with fabric/897 just in case, find the last good version with fabric/865 and restore it with this operation, polling fabric/91 after the 202 response.

## 2. Supplying missing options

A restore fails with `RequiredOptionsMissing`, and the error names the options needed. The caller sends the request again with those keys in `options`.

## 3. Checking the result

After the restore completes, a pipeline reads the definition with fabric/532 and compares it with the expected entity types.
