---
plane: Fabric
spotultra_id: "819"
operation_id: Items_UpdateCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 819 — Items_UpdateCustomStreamConnectorDefinition

## Use this when

- I want to change what a Custom Stream Connector contains.
- I created an empty connector and now want to give it its content.
- I want to deploy a connector definition from source control onto an existing item.
- I want to update the connector and also take its name from the `.platform` file.
