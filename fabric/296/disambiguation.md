---
plane: Fabric
spotultra_id: "296"
operation_id: Topology_ResumeEventstream
capability: eventstream/topology/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 296 — Topology_ResumeEventstream

## Commonly confused with

### Fabric 295 — Topology_PauseEventstream

This id resumes running all supported sources and destinations of the eventstream at once — the whole topology, not a single source or destination (POST); Fabric 295 pauses that same whole eventstream's data flow (POST).

Choose Fabric 295 when: a running eventstream needs to be stopped so data stops flowing through it.
Choose this operation when: a paused eventstream needs to start running again, with a choice of where processing resumes from.

### Fabric 301 — Topology_GetEventstreamTopology

This id resumes data flow through the eventstream (POST, changes state, no response body); Fabric 301 retrieves the eventstream's full topology graph — its sources, destinations, streams, and operators (GET, read-only).

Choose Fabric 301 when: the goal is to see the eventstream's configuration and current status, not change it.
Choose this operation when: the goal is to restart the eventstream's data flow, not inspect it.
