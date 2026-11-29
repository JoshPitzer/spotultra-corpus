---
plane: Fabric
spotultra_id: "296"
operation_id: Topology_ResumeEventstream
capability: eventstream/topology/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 296 — Topology_ResumeEventstream

## 1. Bringing an eventstream back online after maintenance

A team paused an eventstream while a downstream Lakehouse was taken offline for maintenance, and the maintenance window has now ended. Resuming the eventstream with `startType` set to `Now` restarts its sources and destinations so data flow picks back up immediately.

## 2. Recovering without losing the gap

An eventstream was paused during an incident, and the team wants it to catch up on everything it missed rather than skip ahead. Resuming with `startType` set to `WhenLastStopped` restarts the eventstream from the exact point it was paused, so no window of data is silently skipped.

## 3. Restarting from a known checkpoint

An engineer knows precisely when a downstream system became healthy again and wants the eventstream to resume from that specific moment rather than from now or from its last stop time. Resuming with `startType` set to `CustomTime` and a `customStartDateTime` value restarts the eventstream from that chosen UTC timestamp.
