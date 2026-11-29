---
plane: Fabric
spotultra_id: "290"
operation_id: Topology_GetEventstreamDestination
capability: eventstream/destinations/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 290 — Topology_GetEventstreamDestination

## Commonly confused with

### Fabric 291 — Topology_GetEventstreamDestinationConnection

This operation returns the destination's configuration and runtime status; the sibling returns the live network connection details (namespace, EventHub name, consumer group, access keys) for a custom-endpoint destination.

Choose Fabric 291 when: the person needs connection details — a fully qualified namespace, EventHub name, or access keys — to actually connect to the destination.
Choose this operation when: the person wants the destination's configuration, input nodes/schemas, and current run status.

### Fabric 292 — Topology_PauseEventstreamDestination

This operation only reads data; the sibling pauses data flow to that specific destination, an action that changes tenant state (POST).

Choose Fabric 292 when: the person wants to stop a specific destination from receiving events.
Choose this operation when: the person wants to check a destination's details or status without changing anything.

### Fabric 293 — Topology_ResumeEventstreamDestination

This operation only reads data; the sibling resumes previously-paused data flow to that specific destination, an action that changes tenant state (POST).

Choose Fabric 293 when: the person wants to restart data flow into a destination that was previously paused.
Choose this operation when: the person wants to check a destination's details or status without changing anything.
