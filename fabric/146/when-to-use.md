---
plane: Fabric
spotultra_id: "146"
operation_id: Items_UpdateApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 146 — Items_UpdateApacheAirflowJobDefinition

## Use this when

- You need to replace an Apache Airflow job's underlying configuration with a new definition.
- You've changed a job's Airflow properties or compute properties outside the workspace and need to push those changes back in.
- You want to restore a job's configuration from a previously saved definition.
- You're deploying an updated pipeline configuration and need the job's definition to reflect the new version.
- You want a job's item metadata refreshed from its `.platform` file at the same time its definition is replaced.
- You're syncing a job's definition after making changes to it as part of a source-controlled deployment process.
