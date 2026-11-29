---
plane: Fabric
spotultra_id: "817"
operation_id: Items_CreateCustomStreamConnector
capability: eventstream/custom-stream-connector/create
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 817 — Items_CreateCustomStreamConnector

## Commonly confused with

### Fabric 819 — Items_UpdateCustomStreamConnectorDefinition

fabric/819 replaces the definition of an existing connector; this operation creates a new connector.

Choose Fabric 819 when: the connector already exists and only its content should change.

### Fabric 286 — Items_CreateEventstream

fabric/286 creates an eventstream item, not a Custom Stream Connector.

Choose Fabric 286 when: you are creating an eventstream.

### Fabric 344 — Items_CreateItem

fabric/344 is the generic item create for any item type; this operation is the Custom Stream Connector specific route.

Choose Fabric 344 when: you are creating items of several types generically.
