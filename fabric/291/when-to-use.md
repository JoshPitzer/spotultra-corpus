---
plane: Fabric
spotultra_id: "291"
operation_id: Topology_GetEventstreamDestinationConnection
capability: eventstream/destinations/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 291 — Topology_GetEventstreamDestinationConnection

## Use this when

- You need the connection string or access keys to hook an external client up to a custom-endpoint eventstream destination.
- You want the EventHub-compatible namespace and EventHub name so another service can consume events from that destination.
- You're setting up a downstream application that reads from a custom-endpoint destination and need its consumer group name.
- You need to rotate or verify which access key a consuming application should use for a specific destination.
- You're wiring a third-party tool to an eventstream's custom-endpoint output and need the connection coordinates.
