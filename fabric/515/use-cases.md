---
plane: Fabric
spotultra_id: "515"
operation_id: BackgroundJobs_RunOnDemandNotebook
capability: notebook/run/run
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 515 — BackgroundJobs_RunOnDemandNotebook

## 1. Kicking off a fix-forward run after a data issue

A data engineer notices a lakehouse table was refreshed with corrected upstream data and wants the downstream notebook that transforms it to run again immediately, rather than waiting for tonight's scheduled run. They call this operation against the notebook's workspace and item ID to start a fresh run right away.

## 2. Triggering a notebook from a CI/CD pipeline

A team's deployment pipeline finishes promoting a notebook to a test workspace and needs to validate it by executing it as part of the pipeline. Using a service principal, the pipeline calls this operation with a specific Spark compute configuration to run the notebook and then polls the returned job instance for success or failure.

## 3. Re-running a notebook with different input parameters

An analyst wants to check how a parameterized notebook behaves for a different region code without editing the notebook. They call this operation with a `parameters` list overriding the region value for just this run, so the notebook's stored parameter cell is unaffected for future scheduled runs.
