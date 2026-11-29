---
plane: Fabric
spotultra_id: "131"
operation_id: Items_GetApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 131 — Items_GetApacheAirflowJob

## Use this when

- You already know a specific Apache Airflow job's ID and want to see its current details.
- You want to check a job's display name, description, or sensitivity label without pulling every job in the workspace.
- You need to confirm a specific Apache Airflow job still exists before acting on it further.
- You want to see which folder a specific Apache Airflow job currently lives in.
- You need a job's default identity or tags before deciding on a next step.
- You're refreshing the details of one job you already have the ID for, after making a change elsewhere.
