---
plane: Fabric
spotultra_id: "221"
operation_id: BackgroundJobs_RunOnDemandApplyChanges
capability: dataflows/dataflow-jobs/run-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

## 1. Committing query edits right after authoring

A dataflow author just changed several queries in a dataflow and wants those edits committed immediately rather than waiting for the next scheduled run. Triggering the apply-changes job on demand applies the pending edits right away, and the returned job instance URL lets the author confirm the change landed successfully.

## 2. Validating a dataflow before handing it off

Someone preparing a dataflow for a teammate or stakeholder wants to make sure recent edits are fully applied and error-free before saying it's ready. Running the apply-changes job on demand gives an immediate pass/fail signal, via the polled job status, without needing to wait on any schedule.

## 3. One-off apply during iterative development

An engineer is iterating on a dataflow's queries in a development or evaluation environment and wants to apply each round of changes as soon as it is made, rather than configuring a recurring schedule. Triggering the job on demand fits this ad hoc, single-shot workflow exactly.
