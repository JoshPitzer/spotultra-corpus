---
plane: Fabric
spotultra_id: "291"
operation_id: Topology_GetEventstreamDestinationConnection
capability: eventstream/destinations/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 291 — Topology_GetEventstreamDestinationConnection

## Commonly confused with

### Fabric 290 — Topology_GetEventstreamDestination

The sibling returns the destination's configuration, input nodes/schemas, and current run status; it does not return connection credentials.

Choose Fabric 290 when: the person wants to know a destination's configuration or whether it's currently running, paused, or failed.
Choose this operation when: the person needs the actual connection namespace, EventHub name, or access keys to connect to a custom-endpoint destination.

### Fabric 292 — Topology_PauseEventstreamDestination

This operation only reads connection details; the sibling pauses data flow to that specific destination, an action that changes tenant state (POST).

Choose Fabric 292 when: the person wants to stop a specific destination from receiving events.
Choose this operation when: the person wants connection credentials for a destination, not to change its running state.

### Fabric 293 — Topology_ResumeEventstreamDestination

This operation only reads connection details; the sibling resumes previously-paused data flow to that specific destination, an action that changes tenant state (POST).

Choose Fabric 293 when: the person wants to restart data flow into a destination that was previously paused.
Choose this operation when: the person wants connection credentials for a destination, not to change its running state.
