---
plane: Fabric
spotultra_id: "139"
operation_id: Settings_Update_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/update-settings
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

## Use this when

- You need to add, change, or remove an environment variable a DAG relies on.
- You want to change one of the Airflow configuration overrides applied to a job's environment, such as adjusting parallelism.
- You need to enable triggerers so DAGs using deferrable operators can run correctly.
- You want to disable triggerers for an environment that no longer needs them, without losing its other settings.
- You're rolling out a standard set of environment variables and configuration overrides across a job's environment.
