---
plane: Fabric
spotultra_id: "737"
operation_id: Items_DeleteCustomStreamConnector
capability: eventstream/custom-stream-connector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 737 — Items_DeleteCustomStreamConnector

## Commonly confused with

### Fabric 287 — Items_DeleteEventstream

fabric/287 deletes an eventstream item; this operation deletes a Custom Stream Connector item, a different item type.

Choose Fabric 287 when: the item to delete is an eventstream.

### Fabric 348 — Items_DeleteItem

fabric/348 is the generic item delete that works for any item type; this operation is the Custom Stream Connector specific route.

Choose Fabric 348 when: you are working with generic item IDs across item types.

### Fabric 799 — Items_UpdateCustomStreamConnector

fabric/799 renames or redescribes the connector and keeps it; this operation removes it.

Choose Fabric 799 when: the connector should stay and only its name or description should change.
