---
plane: Fabric
spotultra_id: "301"
operation_id: Topology_GetEventstreamTopology
capability: eventstream/topology/get-topology
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 301 — Topology_GetEventstreamTopology

## Use this when

- You want to see everything an eventstream is built from — its sources, destinations, streams, and operators — in one call.
- You need to confirm which sources and destinations are currently attached to an eventstream before making a change.
- You're documenting or auditing an eventstream's design and need its full configuration graph.
- You want to check the current status of each source and destination in an eventstream's topology.
- You're debugging a data flow issue and need to see how the eventstream's operators (filters, joins, aggregations, and so on) connect sources to destinations.
- You need to know an eventstream's compatibility level along with its full source, destination, stream, and operator layout.
