---
plane: PowerBI
spotultra_id: "156"
operation_id: Dataflows_RefreshDataflow
capability: dataflows/refresh-dataflow/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 156 — Dataflows_RefreshDataflow

## 1. Refreshing a dataflow right after a source system update

A team just loaded corrected sales figures into the source database and wants the downstream dataflow reflecting that data before the next scheduled refresh window. Triggering an immediate refresh reloads the dataflow's data now instead of waiting.

## 2. Chaining a dataflow refresh inside a data pipeline

An orchestration process finishes an upstream step and needs the dependent dataflow to reprocess before continuing. Calling this operation as the next pipeline step starts the dataflow's refresh on demand, keeping the pipeline's data current end to end.

## 3. Verifying a dataflow after editing its queries

After modifying a dataflow's query logic, a developer wants to confirm the change works against live data before relying on the next scheduled run. Triggering a refresh immediately, with `MailOnFailure` set, runs the updated queries now and only alerts if something breaks.
