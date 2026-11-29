---
plane: Fabric
spotultra_id: "529"
operation_id: Items_DeleteOntology
capability: ontologies/ontology/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 529 — Items_DeleteOntology

## Use this when

- You need to remove an ontology that's no longer needed from a Fabric workspace.
- You want to soft-delete an ontology so it can potentially be recovered later, rather than losing it outright.
- You need to permanently and irrecoverably remove an ontology, using a hard delete.
- You're cleaning up ontologies left over from a completed project or a decommissioned workspace.
- An automated cleanup script, running as a service principal, needs to delete ontologies that match a retirement policy.
