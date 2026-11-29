---
plane: Fabric
spotultra_id: "295"
operation_id: Topology_PauseEventstream
capability: eventstream/topology/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 295 — Topology_PauseEventstream

## 1. Freezing activity before downstream maintenance

A team is about to take a Lakehouse offline for scheduled maintenance and doesn't want an eventstream still writing into it during the outage. Pausing the eventstream stops all of its supported sources and destinations from running, so no writes are attempted while the downstream system is unavailable.

## 2. Halting a misbehaving eventstream during an incident

An eventstream is producing unexpected or malformed data and an engineer needs to stop the flow immediately while the root cause is investigated. Pausing the eventstream stops it from processing further events, containing the issue without deleting the eventstream's configuration.

## 3. Controlling cost for an eventstream not currently needed

A workspace owner knows a particular eventstream won't be needed again until a later project phase and wants to avoid it running in the meantime. Pausing the eventstream stops its sources and destinations from running so it stops consuming resources, while leaving it in place to resume later.
