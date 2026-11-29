---
plane: Fabric
spotultra_id: "130"
operation_id: Items_DeleteApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 130 — Items_DeleteApacheAirflowJob

## Use this when

- You have an Apache Airflow job that's no longer needed and want it removed from the workspace.
- You want a job soft-deleted so it can potentially still be recovered afterward.
- You need a job permanently and irrecoverably deleted, with no chance of recovery.
- You're cleaning up leftover or test Apache Airflow jobs from a workspace.
- You're decommissioning a pipeline and need its Apache Airflow job removed as part of that teardown.
- You already know the specific job's ID and want that one job, and only that one, gone.
