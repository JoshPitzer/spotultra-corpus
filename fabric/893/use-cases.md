---
plane: Fabric
spotultra_id: "893"
operation_id: BackgroundJobs_RunOnDemandCustomLivePool
capability: spark/environment/run-on-demand-custom-live-pool
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 893 — BackgroundJobs_RunOnDemandCustomLivePool

## 1. Warming before a demo

Ahead of a live demo, an engineer starts the environment's live pool with fabric/893 and watches fabric/776, filtered on `state eq 'InProgress'`, until the activation appears.

## 2. Testing before scheduling

After publishing the environment with fabric/264, a developer runs fabric/893 once, checks the activation's outcome with fabric/777, and only then adds a weekday schedule with fabric/894.

## 3. Recovering from a failed warm-up

fabric/776 shows this morning's scheduled activation failed. Once the cause is fixed, an operator starts a new one with fabric/893.
