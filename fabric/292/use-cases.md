---
plane: Fabric
spotultra_id: "292"
operation_id: Topology_PauseEventstreamDestination
capability: eventstream/destinations/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 292 — Topology_PauseEventstreamDestination

## 1. Pausing writes during Lakehouse table maintenance

A data engineer needs to run schema changes on a Lakehouse table that an eventstream destination writes to. Before making the change, they pause that specific destination so no new events land in the table mid-maintenance, then resume it once the change is complete.

## 2. Halting one output while keeping the rest of the eventstream running

An eventstream feeds several destinations, but one of them — a custom-endpoint destination consumed by a downstream service that's being redeployed — needs to stop temporarily. The operator pauses just that destination, leaving the eventstream's other destinations and sources running normally.

## 3. Stopping delivery to a destination under investigation

Someone notices unexpected error spikes tied to one Eventhouse destination and wants to stop further writes while they diagnose the cause. They pause that destination specifically, isolating the issue without disrupting the rest of the eventstream's topology.
