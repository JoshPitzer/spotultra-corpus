---
plane: Fabric
spotultra_id: "206"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-pipeline-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: This takes no values for the pipeline's parameters: use fabric/370 with the job type `Pipeline`. When the run fails, fabric/928 lists its activities with the error of each; it takes the job instance ID of the run. For a failed run, an empty list means that Fabric refused it before its first activity.
---

# Fabric 206 — BackgroundJobs_RunOnDemandExecute

## Operation

POST `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an immediate, on-demand run of a Fabric data pipeline item, instead of waiting for the pipeline's next scheduled trigger. The call takes no request body — it starts a run of the pipeline as it is currently configured. It takes no values for the pipeline's parameters; fabric/370 with the job type `Pipeline` does.

## What it returns or changes

The call changes tenant state: it starts a new pipeline run and creates a new job instance. A successful call returns `202 Accepted` with no response body, but two headers: `Location`, the URL of the newly created job instance resource, and `Retry-After`, the number of seconds the caller should wait before the first status poll of that instance.

## Who can call it and at what scope

Effects are scoped to the single data pipeline and workspace named in the path — not tenant-wide. The required delegated scope is `DataPipeline.Execute.All` or `Item.Execute.All`. Both interactive users and service principals or managed identities are supported.

## Limitations

If the caller sends too many on-demand run requests, the service returns `429 Too Many Requests` with a `Retry-After` header. Other documented failure modes (default error codes) include insufficient privileges to run the job (`InsufficientPrivileges`), an invalid job type (`InvalidJobType`), too many on-demand job requests (`TooManyRequestsForJobs`), and the target pipeline item not being found (`ItemNotFound`).
