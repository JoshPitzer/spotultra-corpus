---
plane: Fabric
spotultra_id: "132"
operation_id: Items_UpdateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 132 — Items_UpdateApacheAirflowJob

## Use this when

- You want to rename an existing Apache Airflow job.
- You need to update a job's description so it better explains what the job does.
- You're standardizing naming across a workspace and need to correct an existing job's display name.
- You want to change both a job's name and description in the same step.
- You noticed a typo in an Apache Airflow job's name or description and need to fix it.
- You're cleaning up item metadata without touching the job's underlying configuration.
