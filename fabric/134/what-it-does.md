---
plane: Fabric
spotultra_id: "134"
operation_id: Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)
capability: apache-airflow-job/environment/deploy-requirements
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deploys a Python requirements file to an Apache Airflow job's environment, installing the listed packages so the job's DAGs can use them. The caller supplies the requirements either by pointing at an existing requirements file already present in the job (via the `filePath` query parameter) or by sending the requirements file content directly as the request body.

The environment must already be in the "Started" state for the deployment to be accepted. Because installing packages can take time, the operation runs as a long-running operation: an immediate acceptance response is followed by background work to update the environment, and the caller can track progress using the returned operation details.

## What it returns or changes

The call changes the set of Python packages installed in the job's environment. On acceptance (202), the response includes a `Location` header pointing to the long-running operation's status, an `x-ms-operation-id` for tracking, and a `Retry-After` header indicating how long to wait before polling. The optional `filePath` query parameter selects an existing requirements file to deploy; when omitted, the UTF-8 text requirements content sent in the request body is used instead.

## Who can call it and at what scope

Effects are caller-scoped to the single Apache Airflow job identified in the request, not tenant-wide: the caller must have read and write permissions for that specific item. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development only, and is not recommended for production use; it may change based on feedback. The `beta` query parameter must be explicitly set to `true`. The Apache Airflow job must be in the "Started" state when the API is called. The service enforces a rate limit, returning a 429 response with a `Retry-After` header when exceeded.
