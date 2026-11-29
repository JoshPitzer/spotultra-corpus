---
plane: Fabric
spotultra_id: "765"
operation_id: Items_ListCustomStreamConnectors
capability: eventstream/custom-stream-connector/list
method: GET
path: /v1/workspaces/{workspaceId}/customStreamConnectors
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 765 — Items_ListCustomStreamConnectors

## Commonly confused with

### Fabric 766 — Items_GetCustomStreamConnector

fabric/766 returns one connector by item ID; this operation lists all connectors in the workspace.

Choose Fabric 766 when: you already have the connector's item ID.

### Fabric 285 — Items_ListEventstreams

fabric/285 lists eventstream items, not Custom Stream Connector items.

Choose Fabric 285 when: you are looking for eventstreams.

### Fabric 343 — Items_ListItems

fabric/343 lists items of any type in the workspace; this operation returns only Custom Stream Connectors.

Choose Fabric 343 when: you need items of several types at once.
