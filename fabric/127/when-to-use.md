---
plane: Fabric
spotultra_id: "127"
operation_id: PoolManagement_Create_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

## Use this when

- A team needs a new compute configuration for Apache Airflow jobs that doesn't match any existing pool template.
- Standing up a pool template with a specific node size and scale range for a new workload.
- Defining a pool template tied to a particular Apache Airflow job version before rolling it out.
- Setting up a pool template with an always-on shutdown policy for jobs that need to run continuously.
- Creating a dedicated pool template for a project so its compute settings are separate from other jobs' templates.
