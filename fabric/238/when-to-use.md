---
plane: Fabric
spotultra_id: "238"
operation_id: Items_DeleteDigitalTwinBuilder
capability: ontologies/digital-twin-builder/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 238 — Items_DeleteDigitalTwinBuilder

## Use this when

- A Digital Twin Builder ontology item is no longer needed and should be removed from a workspace.
- You're cleaning up a workspace after a project ends and want to soft-delete an item so it can potentially still be recovered.
- You need to permanently and irreversibly remove a Digital Twin Builder item, using the hard-delete option.
- You're decommissioning a test or staging ontology item created during development.
- You're scripting workspace teardown as part of an environment reset and need to remove a Digital Twin Builder item by its ID.
- You accidentally created a Digital Twin Builder item and want to delete it before it's used.
