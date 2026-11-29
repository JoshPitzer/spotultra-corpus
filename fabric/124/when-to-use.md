---
plane: Fabric
spotultra_id: "124"
operation_id: PoolManagement_Delete_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

## Use this when

- A pool template is no longer used by any Apache Airflow job and should be removed to reduce clutter.
- A pool template was created with the wrong compute settings and needs to be taken out before someone assigns it to a job.
- Standardizing on fewer pool templates and retiring the redundant ones.
- Resetting a workspace's default pool template back to the starter pool by removing the current default.
- Cleaning up test or trial pool templates after evaluation is finished.
