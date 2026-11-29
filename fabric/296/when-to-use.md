---
plane: Fabric
spotultra_id: "296"
operation_id: Topology_ResumeEventstream
capability: eventstream/topology/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 296 — Topology_ResumeEventstream

## Use this when

- You have a paused eventstream and want its entire set of sources and destinations flowing together again, not just one destination or one source.
- Downstream maintenance is finished and it's time to let the eventstream start processing once more.
- You want an eventstream to pick up exactly where it left off, from the moment it was last stopped.
- You want an eventstream to start processing fresh from right now, rather than replaying anything it missed.
- You need an eventstream to start from a specific point in time rather than from now or from its last stop.
- You paused an eventstream during an incident and, now that it's resolved, want to bring it back online.
