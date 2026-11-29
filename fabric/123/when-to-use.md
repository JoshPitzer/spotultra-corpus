---
plane: Fabric
spotultra_id: "123"
operation_id: Items_CreateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 123 — Items_CreateApacheAirflowJob

## Use this when

- You need to set up a brand-new Apache Airflow job in a workspace.
- You want the new job placed inside a particular folder rather than at the workspace's root.
- You want the job to start out already configured, by supplying its definition at the moment it's created.
- You need the new job to carry a specific sensitivity label from the moment it's created.
- You want to give the new job a description so others can tell what it's for at a glance.
- You're standing up a new Apache Airflow job as part of provisioning a workspace for a new project.
