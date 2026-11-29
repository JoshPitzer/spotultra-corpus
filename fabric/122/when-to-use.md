---
plane: Fabric
spotultra_id: "122"
operation_id: Items_ListApacheAirflowJobs
capability: apache-airflow-job/apache-airflow-job/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 122 — Items_ListApacheAirflowJobs

## Use this when

- You want to see every Apache Airflow job that currently exists in a workspace.
- You need to check whether a job with a particular name already exists in a workspace before creating a new one.
- You're building an inventory of all the Apache Airflow jobs in a workspace, or in one specific folder of it.
- You need to work through a large set of Apache Airflow jobs a page at a time using a continuation token.
- You have a workspace ID but not the job's ID, and you need to find the job's ID before you can get, update, or delete it individually.
- You want to see only the Apache Airflow jobs directly inside one folder, without also pulling in jobs from its subfolders.
