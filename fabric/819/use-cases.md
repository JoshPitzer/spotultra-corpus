---
plane: Fabric
spotultra_id: "819"
operation_id: Items_UpdateCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 819 — Items_UpdateCustomStreamConnectorDefinition

## 1. Filling an empty connector

A team created a connector with fabric/817 without a definition; once ready, they supply the parts with fabric/819.

## 2. Round-trip edit

A developer reads the definition with fabric/818, adds a new package version, and sends it with `connector.json` and the icon through fabric/819.

## 3. Deploying from Git

A release script pushes the definition stored in the repository to the existing connector with fabric/819 and `updateMetadata` set to true so the display name follows the `.platform` file.
