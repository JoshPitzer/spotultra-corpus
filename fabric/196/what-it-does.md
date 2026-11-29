---
plane: Fabric
spotultra_id: "196"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-dbt-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 196 — BackgroundJobs_RunOnDemandExecute

## Operation

POST `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an immediate, on-demand run of a Fabric DataBuildToolJob (dbt job) item, instead of waiting for the item's next scheduled execution. The call takes no request body — it simply starts a run of the job as it is currently configured.

The DataBuildToolJob item type is currently in Preview.

## What it returns or changes

The call changes tenant state: it starts a new dbt job run and creates a new job instance. A successful call returns `202 Accepted` with no response body, but two headers: `Location`, the URL of the newly created job instance resource, and `Retry-After`, the number of seconds the caller should wait before the first status poll of that instance.

## Who can call it and at what scope

Effects are scoped to the single dbt job item and workspace named in the path — the run affects only that item, not the tenant. The caller must hold a *member* or higher role on the workspace. The required delegated scope is `Item.Execute.All`. Both interactive users and service principals or managed identities are supported.

## Limitations

The DataBuildToolJob item type is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and isn't recommended for production use. If the caller sends too many on-demand run requests, the service returns `429 Too Many Requests` with a `Retry-After` header.
