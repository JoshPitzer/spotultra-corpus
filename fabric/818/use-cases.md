---
plane: Fabric
spotultra_id: "818"
operation_id: Items_GetCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 818 — Items_GetCustomStreamConnectorDefinition

## 1. Edit and write back

A developer gets the definition with fabric/818, edits one part, and writes the full definition back with fabric/819.

## 2. Promoting to another workspace

A script reads the definition with fabric/818 in one workspace and creates a connector with it in another with fabric/817.

## 3. Backup before delete

Before deleting a connector with fabric/737, an admin saves its definition with fabric/818.
