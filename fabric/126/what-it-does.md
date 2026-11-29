---
plane: Fabric
spotultra_id: "126"
operation_id: PoolManagement_List_Airflow_Pool_Templates_(beta)
capability: apache-airflow-job/pool-templates/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Apache Airflow pool templates configured in a workspace. The caller identifies the workspace, and the response is every pool template defined there, each with its compute configuration.

Each returned pool template includes its ID, name, node size, shutdown policy, compute scalability (minimum and maximum node count), and the Apache Airflow job version it targets. This operation returns the full set of pool templates in the workspace — it does not filter to one template by ID.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected. The operation supports pagination for large result sets.

## What it returns or changes

On success the operation returns a 200 OK whose body is a list of pool template entries, each with `id`, `name`, `nodeSize`, `shutdownPolicy`, `computeScalability`, and `apacheAirflowJobVersion`. The response may also include a `continuationToken` and `continuationUri` for retrieving additional pages of results when there are more pool templates than fit in one response. No tenant or workspace state is changed by this call. The optional `continuationToken` parameter retrieves the next page of results.

## Who can call it and at what scope

The caller must have *viewer* or higher workspace role — the effect is scoped to the pool templates of that one workspace, not tenant-wide. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- This API supports pagination.
- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes state `UnknownError` for general failures; no other specific error codes are documented for this operation.
