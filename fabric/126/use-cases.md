---
plane: Fabric
spotultra_id: "126"
operation_id: PoolManagement_List_Airflow_Pool_Templates_(beta)
capability: apache-airflow-job/pool-templates/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

## 1. Choosing a pool template for a new job

Before setting up a new Apache Airflow job, an engineer wants to see all the pool templates already available in the workspace to decide which one fits, or whether a new one is needed. Listing the workspace's pool templates shows every option with its node size and scalability.

## 2. Auditing workspace compute configurations

A workspace admin wants a full picture of the compute pool templates defined in the workspace as part of a periodic review. Listing all pool templates returns their names, node sizes, shutdown policies, and scalability settings in one call.

## 3. Avoiding duplicate templates

Someone about to create a new pool template first wants to check whether an equivalent one already exists. Listing the existing pool templates lets them compare names and settings before deciding to create a new one.
