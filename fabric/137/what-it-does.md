---
plane: Fabric
spotultra_id: "137"
operation_id: Environment_Start_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/start
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an Apache Airflow job's environment, bringing it from a stopped or initial state into a running state so the job's DAGs can execute. Starting can take time, so the operation runs as a long-running operation: it accepts the request and reports that starting is in progress, rather than blocking until the environment is fully up.

The caller tracks completion using the operation details returned on acceptance rather than waiting synchronously on the initial response.

## What it returns or changes

The call changes the Apache Airflow job's environment run state, moving it toward Started. On acceptance (202), the response includes a `Location` header pointing to the long-running operation's status, an `x-ms-operation-id` for tracking, and a `Retry-After` header indicating how long to wait before polling. A 200 response indicates the request completed successfully. There are no request parameters beyond the required path identifiers and the `beta` query flag.

## Who can call it and at what scope

Effects are caller-scoped to the single Apache Airflow job identified in the request, not tenant-wide: the caller must have read and write permissions for that specific item. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development only, and is not recommended for production use; it may change based on feedback. The `beta` query parameter must be explicitly set to `true`. The service enforces a rate limit, returning a 429 response with a `Retry-After` header when exceeded.
