---
plane: Fabric
spotultra_id: "301"
operation_id: Topology_GetEventstreamTopology
capability: eventstream/topology/get-topology
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 301 — Topology_GetEventstreamTopology

## 1. Auditing an eventstream's design

A data engineer reviewing a workspace's data pipelines wants to know exactly what one eventstream is wired to: which sources feed it, which destinations it writes to, and what operators transform the data in between. Retrieving the eventstream's topology returns all of that in a single call, without having to open the eventstream in the designer.

## 2. Checking source and destination health before a change

Before modifying an eventstream, an engineer wants to confirm the current status of each attached source and destination — whether they're running, paused, or in an error state. The topology response includes the status of every source and destination node, giving a quick health check ahead of the change.

## 3. Debugging a broken data path

Data isn't reaching a destination as expected, and someone needs to trace the path from source through the operators to figure out where it breaks. Retrieving the eventstream's topology lays out the full graph of sources, streams, operators, and destinations, including how each node connects to the others via input nodes, making it possible to spot the misconfigured link.
