---
plane: Fabric
spotultra_id: "295"
operation_id: Topology_PauseEventstream
capability: eventstream/topology/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 295 — Topology_PauseEventstream

## Commonly confused with

### Fabric 296 — Topology_ResumeEventstream

This id pauses running all supported sources and destinations of the eventstream at once — the whole topology, not a single source or destination (POST); Fabric 296 resumes previously-paused data flow through the whole eventstream in the same way (POST).

Choose Fabric 296 when: the eventstream is currently paused and data flow needs to start running again.
Choose this operation when: a running eventstream needs to be stopped so data stops flowing through it.

### Fabric 301 — Topology_GetEventstreamTopology

This id pauses data flow through the eventstream (POST, changes state, no response body); Fabric 301 retrieves the eventstream's full topology graph — its sources, destinations, streams, and operators (GET, read-only).

Choose Fabric 301 when: the goal is to see the eventstream's configuration and current status, not change it.
Choose this operation when: the goal is to stop the eventstream's data flow, not inspect it.
