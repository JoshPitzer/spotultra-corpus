---
plane: Fabric
spotultra_id: "680"
operation_id: Compute_Update_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/update-apache-airflow-job-compute
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateCompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 680 — Compute_Update_Apache_Airflow_Job_Compute_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateCompute?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This beta operation updates the compute configuration — node size, autoscaling range, and
related settings — for an Apache Airflow job's environment. It supports long-running operations:
the change can complete synchronously (200) or be accepted and applied in the background (202).
Callers must set the `beta` query parameter to `true` to invoke it, since it is part of a beta
release.

## What it returns or changes

On synchronous success (200) the response carries no body. On an accepted asynchronous request
(202) the response carries `Location`, `x-ms-operation-id`, and `Retry-After` tracking headers
while the compute configuration is updated in the background.

## Who can call it and at what scope

The request is scoped to one workspace and one Apache Airflow job within it; the caller must
have read and write permission on the job. Both user identities and service principal or managed
identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and
is not recommended for production use; it may change based on feedback. The `beta` query
parameter must be `true` on every call.
