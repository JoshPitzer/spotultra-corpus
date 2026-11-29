---
plane: Fabric
spotultra_id: "300"
operation_id: Topology_ResumeEventstreamSource
capability: eventstream/sources/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 300 — Topology_ResumeEventstreamSource

## Commonly confused with

This operation acts on exactly one source of one eventstream — it is not the same as resuming an eventstream's overall data flow topology, and it has no effect on the eventstream's destinations or on any other source.

### Fabric 297 — Topology_GetEventstreamSource

The sibling only reads a source's configuration and status; it never changes anything.

Choose Fabric 297 when: the person wants to check a source's configuration or current status without changing it.
Choose this operation when: the person wants to actually restart events flowing through a specific source that was paused.

### Fabric 298 — Topology_GetEventstreamSourceConnection

The sibling only reads the live network connection details for a custom-endpoint source; it never changes anything.

Choose Fabric 298 when: the person needs connection credentials for a source, not to change its running state.
Choose this operation when: the person wants to actually restart events flowing through a specific source that was paused.

### Fabric 299 — Topology_PauseEventstreamSource

Both this operation and the sibling change a source's running state, but in opposite directions: this resumes previously-paused data flow; the sibling pauses it.

Choose Fabric 299 when: the person wants to stop data flow through a source that is currently running.
Choose this operation when: the person wants to restart data flow through a source that was previously paused.
