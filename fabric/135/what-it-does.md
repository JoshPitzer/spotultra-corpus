---
plane: Fabric
spotultra_id: "135"
operation_id: Requirements_List_Apache_Airflow_Job_Libraries_(beta)
capability: apache-airflow-job/environment/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists the Python libraries currently installed in an Apache Airflow job's environment. For each library it reports the name, the installed version, whether it is a public or private library, and where it was sourced from.

The result set can be paged: when more libraries exist than fit in a single response, a continuation token and continuation URI are returned so the caller can retrieve the next batch. This is a read-only inspection of the environment's installed package set — it has no effect on the environment itself.

## What it returns or changes

Each item in the returned `value` array is an `AirflowLibrary` with `name`, `version`, `libraryType` (Public or Private), and `source` (PyPI or Internal). The response may also include `continuationToken` and `continuationUri` for paging through further results; these are omitted once there are no more records. The optional `continuationToken` query parameter is used to request the next page of results.

## Who can call it and at what scope

Results are caller-scoped to the single Apache Airflow job identified in the request, not tenant-wide: the caller must have read permissions for that specific item. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development only, and is not recommended for production use; it may change based on feedback. The `beta` query parameter must be explicitly set to `true`. The service enforces a rate limit, returning a 429 response with a `Retry-After` header when exceeded. Results are paginated via a continuation token.
