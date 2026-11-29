---
plane: Fabric
spotultra_id: "293"
operation_id: Topology_ResumeEventstreamDestination
capability: eventstream/destinations/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 293 — Topology_ResumeEventstreamDestination

## Commonly confused with

This operation acts on exactly one destination of one eventstream — it is not the same as resuming an eventstream's overall data flow topology, and it has no effect on the eventstream's sources or on any other destination.

### Fabric 290 — Topology_GetEventstreamDestination

The sibling only reads a destination's configuration and status; it never changes anything.

Choose Fabric 290 when: the person wants to check a destination's configuration or current status without changing it.
Choose this operation when: the person wants to actually restart data flowing into a specific destination that was paused.

### Fabric 291 — Topology_GetEventstreamDestinationConnection

The sibling only reads the live network connection details for a custom-endpoint destination; it never changes anything.

Choose Fabric 291 when: the person needs connection credentials for a destination, not to change its running state.
Choose this operation when: the person wants to actually restart data flowing into a specific destination that was paused.

### Fabric 292 — Topology_PauseEventstreamDestination

Both this operation and the sibling change a destination's running state, but in opposite directions: this resumes previously-paused data flow; the sibling pauses it.

Choose Fabric 292 when: the person wants to stop data flow into a destination that is currently running.
Choose this operation when: the person wants to restart data flow into a destination that was previously paused.
