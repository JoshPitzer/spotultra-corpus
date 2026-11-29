---
plane: Fabric
spotultra_id: "301"
operation_id: Topology_GetEventstreamTopology
capability: eventstream/topology/get-topology
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 301 — Topology_GetEventstreamTopology

## Commonly confused with

### Fabric 295 — Topology_PauseEventstream

This id retrieves the eventstream's full topology graph — its sources, destinations, streams, and operators (GET, read-only); Fabric 295 pauses running all supported sources and destinations of the whole eventstream at once (POST, changes state).

Choose Fabric 295 when: the goal is to stop the eventstream's data flow, not inspect it.
Choose this operation when: the goal is to see the eventstream's configuration and current status, not change it.

### Fabric 296 — Topology_ResumeEventstream

This id retrieves the eventstream's full topology graph — its sources, destinations, streams, and operators (GET, read-only); Fabric 296 resumes running all supported sources and destinations of the whole eventstream at once (POST, changes state).

Choose Fabric 296 when: the goal is to restart the eventstream's data flow, not inspect it.
Choose this operation when: the goal is to see the eventstream's configuration and current status, not change it.
