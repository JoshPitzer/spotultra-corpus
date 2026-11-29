---
plane: Fabric
spotultra_id: "136"
operation_id: Settings_Get_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/get-settings
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

## Use this when

- You want to see which environment variables are currently configured for an Apache Airflow job's DAGs.
- You need to check the current Airflow configuration overrides applied to a job's environment.
- You want to confirm whether triggerers are enabled or disabled for a job's environment.
- You're about to change a job's environment settings and want to capture the existing values first, so you know what to preserve.
- You're troubleshooting a DAG that depends on an environment variable or configuration override and need to confirm what's actually set.
- You're documenting the current configuration of an Apache Airflow job's environment.
