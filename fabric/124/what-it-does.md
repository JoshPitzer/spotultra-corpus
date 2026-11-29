---
plane: Fabric
spotultra_id: "124"
operation_id: PoolManagement_Delete_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

## Operation

DELETE `/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one Apache Airflow pool template from a workspace. The caller identifies the workspace and the specific pool template by its ID, and that pool template is removed.

Pool templates define the compute settings — node size, shutdown policy, and node-count scalability — that an Apache Airflow job can be assigned. Deleting a pool template has a special case: deleting the workspace's default pool template resets the workspace back to the starter pool rather than leaving it without one.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected.

## What it returns or changes

On success the operation returns a 200 OK with no response body; the named pool template is removed from the workspace. If the deleted template was the workspace's default, the workspace reverts to the starter pool. There are no optional parameters beyond the required `beta=true` flag — the only variable input is which pool template ID to delete.

## Who can call it and at what scope

The caller must have *admin* workspace role — the effect is scoped to the pool templates of that one workspace, not tenant-wide. The required delegated scope is `Workspace.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- Deleting the default pool template resets the workspace back to the starter pool.
- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes state `UnknownError` for general failures; no other specific error codes are documented for this operation.
