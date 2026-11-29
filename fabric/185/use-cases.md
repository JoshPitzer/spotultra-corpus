---
plane: Fabric
spotultra_id: "185"
operation_id: Items_DeleteDataAgent
capability: agents/data-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 185 — Items_DeleteDataAgent

## 1. Removing an outdated data agent during workspace cleanup

A workspace owner is tidying up their workspace and finds a DataAgent nobody uses anymore. They delete it by its item ID, using the default soft delete so it remains recoverable for a while in case it's needed again.

## 2. Permanently deleting a data agent that contains sensitive test configuration

A team built a DataAgent for testing purposes with sample configuration they don't want retained anywhere, even in a recoverable state. They delete it with the hard-delete option so it's permanently removed and cannot be restored.

## 3. Tearing down a project's data agent as part of decommissioning

A project is being shut down, and its DataAgent should be removed as part of retiring all the project's Fabric items. They delete the DataAgent by ID as one step of the broader workspace teardown.
