---
plane: Fabric
spotultra_id: "299"
operation_id: Topology_PauseEventstreamSource
capability: eventstream/sources/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 299 — Topology_PauseEventstreamSource

## 1. Pausing ingestion during upstream system maintenance

A data engineer needs to perform maintenance on an Azure SQL database that feeds a CDC source into an eventstream. Before the maintenance window, they pause that specific source so it stops trying to ingest changes mid-maintenance, then resume it once the change is complete.

## 2. Halting one input while keeping the rest of the eventstream running

An eventstream ingests from several sources, but one of them — a custom-endpoint source fed by a producer that's being redeployed — needs to stop temporarily. The operator pauses just that source, leaving the eventstream's other sources and destinations running normally.

## 3. Stopping intake from a source under investigation

Someone notices malformed events entering the eventstream and traces them to one Kafka source. They pause that source specifically to stop further bad data from entering while they diagnose the producer, without disrupting the rest of the eventstream's topology.
