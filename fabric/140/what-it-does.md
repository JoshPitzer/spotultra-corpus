---
plane: Fabric
spotultra_id: "140"
operation_id: Environment_Get_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads the current run status of an Apache Airflow job's environment: whether it is initializing, starting, started, stopping, stopped, upgrading, or has encountered a failure. It is a single, simple status check that answers "is this environment up right now, and if not, what is it doing."

It does not report compute sizing, installed libraries, or configuration settings — only the current lifecycle state of the environment itself. Calling it has no side effects; it is a read-only status check.

## What it returns or changes

The response is a single `status` field taking one of: `Initial`, `Starting`, `Started`, `Stopping`, `Stopped`, `Upgrading`, or `Failed`. Microsoft's documentation notes additional statuses may be added over time. There are no request parameters beyond the required path identifiers and the `beta` query flag.

## Who can call it and at what scope

Results are caller-scoped to the single Apache Airflow job identified in the request, not tenant-wide: the caller must have read permissions for that specific item. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development only, and is not recommended for production use; it may change based on feedback. The `beta` query parameter must be explicitly set to `true`. The service enforces a rate limit, returning a 429 response with a `Retry-After` header when exceeded. No other limitations are stated.
