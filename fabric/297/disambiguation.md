---
plane: Fabric
spotultra_id: "297"
operation_id: Topology_GetEventstreamSource
capability: eventstream/sources/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 297 — Topology_GetEventstreamSource

## Commonly confused with

### Fabric 298 — Topology_GetEventstreamSourceConnection

This operation returns the source's configuration and runtime status; the sibling returns the live network connection details (namespace, EventHub name, access keys) for a custom-endpoint source.

Choose Fabric 298 when: the person needs connection details — a fully qualified namespace, EventHub name, or access keys — to actually connect to or feed the source.
Choose this operation when: the person wants the source's configuration, input schemas, and current run status.

### Fabric 299 — Topology_PauseEventstreamSource

This operation only reads data; the sibling pauses data flow through that specific source, an action that changes tenant state (POST).

Choose Fabric 299 when: the person wants to stop a specific source from ingesting events. A `BusinessEvents` source does not support source-level pause, so Fabric 299 does not apply to it.
Choose this operation when: the person wants to check a source's details or status without changing anything.

### Fabric 300 — Topology_ResumeEventstreamSource

This operation only reads data; the sibling resumes previously-paused data flow through that specific source, an action that changes tenant state (POST).

Choose Fabric 300 when: the person wants to restart data flow through a source that was previously paused. A `BusinessEvents` source does not support source-level resume, so Fabric 300 does not apply to it.
Choose this operation when: the person wants to check a source's details or status without changing anything.
