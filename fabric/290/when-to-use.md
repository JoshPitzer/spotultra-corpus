---
plane: Fabric
spotultra_id: "290"
operation_id: Topology_GetEventstreamDestination
capability: eventstream/destinations/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 290 — Topology_GetEventstreamDestination

## Use this when

- You know which destination you're interested in and want its full configuration and current status in one call.
- You want to confirm whether a specific eventstream destination is currently running, paused, or has failed.
- You need to check the type-specific settings of one destination — for example, which Lakehouse table, Eventhouse database, notebook, or business event type it's writing to.
- You want to see the input nodes and input schemas feeding a particular destination before troubleshooting a data flow issue.
- You're building a status check or health dashboard that reads the state of one known destination by its ID.
- You need to confirm a destination's error details after being alerted that something in the eventstream isn't behaving.
