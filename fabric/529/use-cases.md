---
plane: Fabric
spotultra_id: "529"
operation_id: Items_DeleteOntology
capability: ontologies/ontology/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 529 — Items_DeleteOntology

## 1. Retiring an ontology from a completed project

A project has wrapped up and its ontology, built to model that project's specific business concepts, is no longer needed. Deleting the ontology (soft delete, by default) removes it from active use in the workspace while leaving open the possibility of recovery if it turns out to still be needed.

## 2. Permanently removing an ontology that must not be recoverable

An organization needs to permanently erase an ontology that contained sensitive or incorrect modeling and must not be recoverable under any circumstance. Calling this operation with `hardDelete` set to `true` removes the ontology with no possibility of recovery.

## 3. Automated cleanup of unused ontologies

A platform team runs a periodic job that identifies ontologies unused for a defined retention period and removes them to keep workspaces tidy. A service principal calls this operation for each ontology identified for cleanup.
