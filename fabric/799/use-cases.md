---
plane: Fabric
spotultra_id: "799"
operation_id: Items_UpdateCustomStreamConnector
capability: eventstream/custom-stream-connector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 799 — Items_UpdateCustomStreamConnector

## 1. Applying a naming convention

An admin lists connectors with fabric/765 and renames each with fabric/799 to add a team prefix.

## 2. Documenting a connector

An engineer adds a description explaining the connector's purpose with fabric/799 and checks it with fabric/766.

## 3. Rename versus content change

A developer needs to change both the name and the content; they rename with fabric/799 and replace the content with fabric/819.
