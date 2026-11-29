---
plane: Fabric
spotultra_id: "737"
operation_id: Items_DeleteCustomStreamConnector
capability: eventstream/custom-stream-connector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 737 — Items_DeleteCustomStreamConnector

## Use this when

- I no longer need a Custom Stream Connector and want to remove it from the workspace.
- I created a test Custom Stream Connector and want to clean it up.
- I am tearing down a workspace's streaming setup and removing its connector items.
- I want to recreate a Custom Stream Connector from scratch after deleting the old one.
