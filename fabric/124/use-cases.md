---
plane: Fabric
spotultra_id: "124"
operation_id: PoolManagement_Delete_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

## 1. Retiring an unused pool template

A workspace admin notices a pool template that no Apache Airflow job references anymore and wants it removed to keep the pool template list clean. Deleting it by ID removes it from the workspace.

## 2. Correcting a misconfigured template

An admin created a pool template with the wrong node size or scalability settings and wants to remove it before anyone assigns it to a job, planning to create a corrected one afterward. Deleting the mistaken template by ID clears it out.

## 3. Resetting to the starter pool

An admin wants the workspace to fall back to its default starter pool configuration and deletes the current default pool template to trigger that reset.
