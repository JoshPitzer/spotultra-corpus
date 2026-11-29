---
plane: Fabric
spotultra_id: "300"
operation_id: Topology_ResumeEventstreamSource
capability: eventstream/sources/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 300 — Topology_ResumeEventstreamSource

## 1. Resuming ingestion after upstream maintenance

A data engineer paused a CDC source earlier while maintenance was performed on the source Azure SQL database. Now that maintenance is done, they resume the source with `startType` set to `WhenLastStopped` so it picks up exactly where it left off, without missing or duplicating changes.

## 2. Restarting a source after a producer comes back online

A custom-endpoint source was paused while the producing service was being redeployed. Once the service is confirmed healthy again, the operator resumes the source so it starts ingesting events from it once more.

## 3. Resuming a source from a specific point in time

After an extended pause on a Kafka source, someone wants the source to resume only from a known-good offset rather than replaying everything since the pause. They resume it with `startType` set to `CustomTime` and a specific `customStartDateTime`.
