---
plane: Fabric
spotultra_id: "300"
operation_id: Topology_ResumeEventstreamSource
capability: eventstream/sources/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 300 — Topology_ResumeEventstreamSource

## Use this when

- You paused one source earlier and now want it to start ingesting events again.
- You want to restart intake from an Event Hub or Kafka source and pick up right where the source left off.
- You need to resume a single custom-endpoint or database CDC source without touching the rest of the eventstream.
- You want the source to catch up on events from the exact moment it was paused, rather than starting fresh.
- You need to resume a source starting from a specific point in time you choose.
- You've finished maintenance on a paused source's upstream system and are ready to let it feed the eventstream again.
