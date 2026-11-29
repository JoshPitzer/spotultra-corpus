---
plane: Fabric
spotultra_id: "145"
operation_id: Items_GetApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 145 — Items_GetApacheAirflowJobDefinition

## Use this when

- You need the full underlying configuration content of an Apache Airflow job, not just its name and description.
- You want to inspect or back up a job's Airflow properties and compute properties before making changes.
- You're comparing the actual configuration of two Apache Airflow jobs and need each one's definition content.
- You want to retrieve a job's definition in a particular format.
- You're preparing to move a job's configuration elsewhere and need to export its definition first.
- You need to review exactly what a job is configured to run before trusting it in a workflow.
