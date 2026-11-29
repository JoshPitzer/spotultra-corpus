---
plane: Fabric
spotultra_id: "766"
operation_id: Items_GetCustomStreamConnector
capability: eventstream/custom-stream-connector/get
method: GET
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 766 — Items_GetCustomStreamConnector

## 1. Checking before a change

An engineer reads the connector with fabric/766 to confirm its current name, then renames it with fabric/799.

## 2. Verifying creation

After fabric/817 finishes, a script reads the new connector with fabric/766 to record its `id` and `folderId`.

## 3. Checking the label

A compliance reviewer reads each connector listed by fabric/765 with fabric/766 to check `sensitivityLabel`.
