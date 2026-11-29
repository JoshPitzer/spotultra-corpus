---
plane: Fabric
spotultra_id: "293"
operation_id: Topology_ResumeEventstreamDestination
capability: eventstream/destinations/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 293 — Topology_ResumeEventstreamDestination

## 1. Resuming writes after Lakehouse table maintenance

A data engineer paused a destination earlier to run schema changes on the Lakehouse table it writes to. Now that the change is done, they resume the destination with `startType` set to `WhenLastStopped` so it picks up exactly where it left off, without missing or duplicating events.

## 2. Restarting a destination after a downstream service comes back online

A custom-endpoint destination was paused while the consuming service was being redeployed. Once the service is confirmed healthy again, the operator resumes the destination so it starts delivering events to it once more.

## 3. Resuming a destination from a specific point in time

After an extended pause on an Eventhouse destination, someone wants the destination to resume only from a known-good checkpoint rather than replaying everything since the pause. They resume it with `startType` set to `CustomTime` and a specific `customStartDateTime`.
