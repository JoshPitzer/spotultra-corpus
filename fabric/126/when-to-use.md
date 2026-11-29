---
plane: Fabric
spotultra_id: "126"
operation_id: PoolManagement_List_Airflow_Pool_Templates_(beta)
capability: apache-airflow-job/pool-templates/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

## Use this when

- Someone wants to see every compute pool template available in a workspace before assigning one to an Apache Airflow job.
- A workspace admin is auditing which pool templates exist and what node sizes they use.
- Choosing between multiple pool templates and needing to compare their scalability settings side by side.
- Checking whether a pool template with a particular name already exists before creating a new one.
- Reviewing the workspace's pool template inventory as part of general housekeeping.
