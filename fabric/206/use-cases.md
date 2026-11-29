---
plane: Fabric
spotultra_id: "206"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-pipeline-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 206 — BackgroundJobs_RunOnDemandExecute

## 1. Confirming a pipeline fix outside its schedule

A data engineer just fixed a bug in a Fabric data pipeline and wants to see the fix work right away, rather than waiting for the pipeline's nightly schedule to fire. Calling this operation starts a fresh run immediately and hands back a link the engineer can use to watch it through to completion.

## 2. Triggering a pipeline from a deployment script

A team's release automation needs to run a data pipeline as the final step of a deployment, right after new configuration is pushed out. This operation lets the script start the pipeline programmatically and track the run using the job instance URL it returns.

## 3. Launching a pipeline in response to an event

An event-driven workflow needs to launch a specific data pipeline the moment a particular business event occurs — for example, when a partner system signals that new data has landed. This operation lets the workflow start the pipeline the instant the trigger fires, instead of waiting for a scheduled run.
