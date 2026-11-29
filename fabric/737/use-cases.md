---
plane: Fabric
spotultra_id: "737"
operation_id: Items_DeleteCustomStreamConnector
capability: eventstream/custom-stream-connector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 737 — Items_DeleteCustomStreamConnector

## 1. Cleaning up a test connector

A developer lists the workspace's connectors with fabric/765, finds the one named for testing, and deletes it with fabric/737.

## 2. Replacing a connector

A team saves the current definition with fabric/818, deletes the connector with fabric/737, and creates a new one with fabric/817 using an edited definition.

## 3. Confirming before delete

An admin reads the connector with fabric/766 to confirm its display name and folder, then removes it with fabric/737.
