---
plane: Fabric
spotultra_id: "766"
operation_id: Items_GetCustomStreamConnector
capability: eventstream/custom-stream-connector/get
method: GET
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 766 — Items_GetCustomStreamConnector

## Commonly confused with

### Fabric 818 — Items_GetCustomStreamConnectorDefinition

fabric/818 returns the connector's definition (its content parts); this operation returns only item metadata.

Choose Fabric 818 when: you need the connector's content, not its properties.

### Fabric 765 — Items_ListCustomStreamConnectors

fabric/765 lists all connectors in the workspace; this operation returns one by ID.

Choose Fabric 765 when: you do not yet know the item ID.

### Fabric 288 — Items_GetEventstream

fabric/288 reads an eventstream item, not a Custom Stream Connector.

Choose Fabric 288 when: the item is an eventstream.
