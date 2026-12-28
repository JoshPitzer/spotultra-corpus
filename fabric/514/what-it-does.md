---
plane: Fabric
spotultra_id: "514"
operation_id: BackgroundJobs_Get_Notebook_Job_Instance_(beta)
capability: fabric-jobs/background-jobs/get-notebook-instance
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Why a Spark run failed is in its driver log: fabric/929.
---

# Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves a single job instance of a specific Fabric notebook, identified by its job instance ID within a given workspace and notebook. It is a read-only lookup: given a workspace ID, a notebook ID, and a job instance ID, it returns the current state and details of that one run.

The response describes the run's lifecycle (start and end time, status, invoke type) and, depending on which compute engine executed the notebook, additional compute-specific details. A notebook job instance can run on Spark, Jupyter, or Data Warehouse compute, and the returned properties reflect whichever engine handled that run — for example a Spark run's Livy session and Spark UI links, a Jupyter run's session ID, or a Data Warehouse run's primary warehouse reference — plus, for any engine, the exit value the notebook set when it finished.

This API is part of a Beta release, provided for evaluation and development purposes and not recommended for production use, and callers must set the `beta` query parameter to `true` to invoke it.

## What it returns or changes

The response body is a `NotebookJobInstance` object containing: `id` (the job instance ID), `itemId` (the notebook's item ID), `jobType`, `invokeType` (`Scheduled` or `Manual`), `status` (`NotStarted`, `InProgress`, `Completed`, `Failed`, `Cancelled`, or `Deduped`), `rootActivityId`, `startTimeUtc`, `endTimeUtc`, and `failureReason` (populated with error details when the job failed). It also includes `properties`, whose shape depends on the `compute` value (`Spark`, `Jupyter`, or `DataWarehouse`) and carries an `exitValue` plus compute-specific `computeDetails` such as Spark Livy/monitoring links, the Jupyter session ID, or the primary warehouse reference. A successful response also carries a `Retry-After` header telling the caller how long to wait before checking the job instance's status again. This is a read operation; it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the caller: the request is made in the context of the calling identity against one workspace, notebook, and job instance, and returns only that job instance's data. The caller must hold Notebook.Read.All, Notebook.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All as a delegated scope. Both user identities and service principal or managed identities are supported.

## Limitations

This API is part of a Beta release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. The `beta` query parameter must be set to `true` on every call. The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header stating how long to wait before retrying.
