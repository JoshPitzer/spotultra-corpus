---
plane: Fabric
spotultra_id: "817"
operation_id: Items_CreateCustomStreamConnector
capability: eventstream/custom-stream-connector/create
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 817 — Items_CreateCustomStreamConnector

## 1. Copying a connector between workspaces

A developer exports a connector's definition with fabric/818 in the development workspace and creates a new connector with that definition in the test workspace with fabric/817.

## 2. Create first, define later

A team creates an empty connector with fabric/817 so others can find it, then supplies the content with fabric/819 once it is ready.

## 3. Following provisioning

fabric/817 returns 202; the script polls fabric/91 until the operation finishes and then reads the item with fabric/766.
