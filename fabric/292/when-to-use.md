---
plane: Fabric
spotultra_id: "292"
operation_id: Topology_PauseEventstreamDestination
capability: eventstream/destinations/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 292 — Topology_PauseEventstreamDestination

## Use this when

- You want to stop one specific destination from receiving events, without touching the rest of the eventstream.
- You need to temporarily halt writes into a Lakehouse or Eventhouse target while you perform maintenance on it.
- You're troubleshooting a downstream system and want to stop new events from landing there while you investigate.
- You want to pause a single custom-endpoint or Activator destination ahead of a planned change to that target.
- You need to stop one output of an eventstream while the eventstream keeps running for its other destinations.
