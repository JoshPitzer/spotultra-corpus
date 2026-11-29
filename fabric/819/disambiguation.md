---
plane: Fabric
spotultra_id: "819"
operation_id: Items_UpdateCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 819 — Items_UpdateCustomStreamConnectorDefinition

## Commonly confused with

### Fabric 799 — Items_UpdateCustomStreamConnector

fabric/799 changes only the connector's display name and description; this operation replaces its content.

Choose Fabric 799 when: you only need to rename or redescribe the connector.

### Fabric 817 — Items_CreateCustomStreamConnector

fabric/817 creates a new connector (optionally with a definition); this operation changes the definition of one that exists.

Choose Fabric 817 when: the connector does not exist yet.

### Fabric 302 — Items_UpdateEventstreamDefinition

fabric/302 updates an eventstream's definition, not a Custom Stream Connector's.

Choose Fabric 302 when: the item is an eventstream.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 is the generic update definition for any item type; this operation is the Custom Stream Connector specific route.

Choose Fabric 383 when: you are working with generic item IDs.
