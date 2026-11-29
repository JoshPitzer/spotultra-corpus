---
plane: Fabric
spotultra_id: "299"
operation_id: Topology_PauseEventstreamSource
capability: eventstream/sources/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 299 — Topology_PauseEventstreamSource

## Use this when

- You want to stop one specific source from ingesting events, without touching the rest of the eventstream.
- You need to temporarily halt intake from an Event Hub or Kafka source while you perform maintenance on it.
- You're troubleshooting a noisy or malformed data feed and want to stop new events from that one source while you investigate.
- You want to pause a single custom-endpoint or database CDC source ahead of a planned change to that system.
- You need to stop one input of an eventstream while the eventstream keeps running for its other sources.
