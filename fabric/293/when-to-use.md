---
plane: Fabric
spotultra_id: "293"
operation_id: Topology_ResumeEventstreamDestination
capability: eventstream/destinations/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 293 — Topology_ResumeEventstreamDestination

## Use this when

- You paused one destination earlier and now want it to start receiving events again.
- You want to restart writes into a Lakehouse or Eventhouse target and pick up right where the destination left off.
- You need to resume a single custom-endpoint or Activator destination without touching the rest of the eventstream.
- You want the destination to catch up on events from the exact moment it was paused, rather than starting fresh.
- You need to resume a destination starting from a specific point in time you choose.
- You've finished maintenance on a paused destination's target and are ready to let data flow into it again.
