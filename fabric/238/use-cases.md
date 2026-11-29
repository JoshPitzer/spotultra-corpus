---
plane: Fabric
spotultra_id: "238"
operation_id: Items_DeleteDigitalTwinBuilder
capability: ontologies/digital-twin-builder/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 238 — Items_DeleteDigitalTwinBuilder

## 1. Retiring an ontology item after a project ends

A team wraps up a digital twin modeling project and no longer needs the Digital Twin Builder item that supported it. Deleting the item removes it from the workspace, soft-deleted by default so it can potentially still be recovered if needed.

## 2. Permanently removing a sensitive test item

A developer created a Digital Twin Builder item during testing that contained data that shouldn't be recoverable. Deleting it with `hardDelete=true` ensures the item is permanently removed and cannot be restored.

## 3. Automated workspace cleanup in a CI/CD pipeline

A deployment pipeline provisions a temporary Digital Twin Builder item for validation and needs to tear it down afterward. Calling delete on the item's ID as part of the pipeline's cleanup step removes the item automatically once validation completes.
