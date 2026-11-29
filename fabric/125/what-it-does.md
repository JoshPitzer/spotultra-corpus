---
plane: Fabric
spotultra_id: "125"
operation_id: PoolManagement_Get_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the details of one Apache Airflow pool template in a workspace. The caller identifies the workspace and the specific pool template by its ID, and the response describes that pool template's compute configuration.

A pool template's details include its ID, name, node size, shutdown policy, compute scalability (minimum and maximum node count), and the Apache Airflow job version it targets. This operation reads a single, named pool template — it does not return every pool template in the workspace.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected.

## What it returns or changes

On success the operation returns a 200 OK whose body is the pool template's details: `id`, `name`, `nodeSize` (for example Small or Large), `shutdownPolicy` (for example AlwaysOn or OneHourInactivity), `computeScalability` (minimum and maximum node counts, each with a minimum value of 5), and `apacheAirflowJobVersion`. No tenant or workspace state is changed by this call. There are no optional parameters beyond the required `beta=true` flag.

## Who can call it and at what scope

The caller must have *viewer* or higher workspace role — the effect is scoped to the pool templates of that one workspace, not tenant-wide. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes state `UnknownError` for general failures; no other specific error codes are documented for this operation.
