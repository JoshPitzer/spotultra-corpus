---
plane: Fabric
spotultra_id: "223"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: dataflows/dataflow-jobs/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 223 — BackgroundJobs_RunOnDemandExecute

## 1. Refreshing a dataflow right after a source update

A source system just finished loading new records, and a person wants the dataflow that reads from it to pick up those records immediately instead of waiting for its next scheduled run. Triggering an on-demand execute job starts the refresh right away and returns a job instance the caller can track to confirm it finished.

## 2. Applying pending edits and running the refresh in one call

Someone edited the dataflow's query logic and wants the very next run to reflect those edits rather than the previously saved version. Passing `ApplyChangesIfNeeded` in the execute request applies the pending changes first and then runs the dataflow with the updated definition, in a single on-demand call.

## 3. Running a dataflow once with overridden parameter values

An analyst wants to test how a parameterized dataflow behaves with a different threshold or key value without permanently changing the dataflow's saved parameters. Supplying override values in the execute request runs that single instance with the substituted values while leaving the dataflow's stored configuration untouched.
