---
plane: Fabric
spotultra_id: "125"
operation_id: PoolManagement_Get_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

## Use this when

- Someone needs to see the exact node size and shutdown policy configured on a specific pool template.
- Before assigning a pool template to an Apache Airflow job, someone wants to confirm its compute scalability settings.
- A person is troubleshooting why an Apache Airflow job scaled a certain way and wants to check the pool template's node count range.
- Verifying which Apache Airflow job version a pool template targets before reusing it.
- Confirming a pool template's current configuration before deciding whether to delete or keep it.
