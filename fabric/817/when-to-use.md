---
plane: Fabric
spotultra_id: "817"
operation_id: Items_CreateCustomStreamConnector
capability: eventstream/custom-stream-connector/create
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 817 — Items_CreateCustomStreamConnector

## Use this when

- I want to create a new Custom Stream Connector in a workspace.
- I have a connector definition from another workspace and want to create a copy here.
- I want to create an empty connector now and add its content later.
- I am deploying connector items from source control by script.
