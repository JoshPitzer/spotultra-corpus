---
plane: Fabric
spotultra_id: "139"
operation_id: Settings_Update_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/update-settings
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

## 1. Adding a credential a DAG needs

A new DAG needs an API key available as an environment variable. An engineer submits an updated settings payload including the new variable alongside the existing ones, so the DAG can read it at runtime.

## 2. Tuning Airflow configuration for throughput

A team notices task scheduling is slower than expected and wants to raise Airflow's parallelism setting. They submit an update with a new `core.parallelism` override in the configuration overrides to adjust how many tasks run concurrently.

## 3. Enabling triggerers for deferrable operators

A team starts using deferrable operators that depend on triggerers running, but the environment currently has triggerers disabled. They update the environment's settings to set `triggerers` to Enabled so the new operators function correctly.
