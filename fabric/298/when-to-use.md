---
plane: Fabric
spotultra_id: "298"
operation_id: Topology_GetEventstreamSourceConnection
capability: eventstream/sources/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 298 — Topology_GetEventstreamSourceConnection

## Use this when

- You need the connection string or access keys to send events into a custom-endpoint eventstream source.
- You want the EventHub-compatible namespace and EventHub name so an external producer can publish into that source.
- You're setting up an application that writes events into a custom-endpoint source and need its connection coordinates.
- You need to verify or rotate which access key a producing application should use for a specific source.
- You're wiring a third-party tool to feed an eventstream's custom-endpoint input and need the connection details.
