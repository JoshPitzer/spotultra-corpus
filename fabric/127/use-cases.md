---
plane: Fabric
spotultra_id: "127"
operation_id: PoolManagement_Create_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

## 1. Standing up compute for a new workload

A team is onboarding a new Apache Airflow job and needs a pool template sized for its expected load. Creating a pool template with the chosen node size and scalability range gives the job somewhere to run.

## 2. Separating dev and production compute

An admin wants dedicated pool templates for development and production Apache Airflow jobs so they don't share the same scaling behavior. Creating a new pool template with its own settings establishes that separation.

## 3. Matching a pool template to an Airflow version

A team needs a pool template configured for a specific Apache Airflow job version before migrating their workflows to it. Creating a pool template with that version set ensures the compute configuration matches.
