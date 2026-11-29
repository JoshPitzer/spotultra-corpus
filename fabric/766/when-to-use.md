---
plane: Fabric
spotultra_id: "766"
operation_id: Items_GetCustomStreamConnector
capability: eventstream/custom-stream-connector/get
method: GET
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 766 — Items_GetCustomStreamConnector

## Use this when

- I have a Custom Stream Connector's item ID and want its name, description and folder.
- I want to confirm a connector exists before changing or deleting it.
- I need the connector's sensitivity label or default identity.
- I want to check the result of a rename.
