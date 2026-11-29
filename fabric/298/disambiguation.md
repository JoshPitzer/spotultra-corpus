---
plane: Fabric
spotultra_id: "298"
operation_id: Topology_GetEventstreamSourceConnection
capability: eventstream/sources/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 298 — Topology_GetEventstreamSourceConnection

## Commonly confused with

### Fabric 297 — Topology_GetEventstreamSource

The sibling returns the source's configuration, input schema, and current run status; it does not return connection credentials.

Choose Fabric 297 when: the person wants to know a source's configuration or whether it's currently running, paused, or failed.
Choose this operation when: the person needs the actual connection namespace, EventHub name, or access keys to feed events into a custom-endpoint source.

### Fabric 299 — Topology_PauseEventstreamSource

This operation only reads connection details; the sibling pauses data flow through that specific source, an action that changes tenant state (POST).

Choose Fabric 299 when: the person wants to stop a specific source from ingesting events.
Choose this operation when: the person wants connection credentials for a source, not to change its running state.

### Fabric 300 — Topology_ResumeEventstreamSource

This operation only reads connection details; the sibling resumes previously-paused data flow through that specific source, an action that changes tenant state (POST).

Choose Fabric 300 when: the person wants to restart data flow through a source that was previously paused.
Choose this operation when: the person wants connection credentials for a source, not to change its running state.
