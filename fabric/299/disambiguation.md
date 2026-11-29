---
plane: Fabric
spotultra_id: "299"
operation_id: Topology_PauseEventstreamSource
capability: eventstream/sources/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 299 — Topology_PauseEventstreamSource

## Commonly confused with

This operation acts on exactly one source of one eventstream — it is not the same as pausing an eventstream's overall data flow topology, and it has no effect on the eventstream's destinations or on any other source.

### Fabric 297 — Topology_GetEventstreamSource

The sibling only reads a source's configuration and status; it never changes anything.

Choose Fabric 297 when: the person wants to check a source's configuration or current status without changing it.
Choose this operation when: the person wants to actually stop events from being ingested through a specific source.

### Fabric 298 — Topology_GetEventstreamSourceConnection

The sibling only reads the live network connection details for a custom-endpoint source; it never changes anything.

Choose Fabric 298 when: the person needs connection credentials for a source, not to change its running state.
Choose this operation when: the person wants to actually stop events from being ingested through a specific source.

### Fabric 300 — Topology_ResumeEventstreamSource

Both this operation and the sibling change a source's running state, but in opposite directions: this pauses; the sibling resumes previously-paused data flow.

Choose Fabric 300 when: the person wants to restart data flow through a source that was previously paused.
Choose this operation when: the person wants to stop data flow through a source that is currently running.
