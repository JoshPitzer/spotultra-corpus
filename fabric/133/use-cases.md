---
plane: Fabric
spotultra_id: "133"
operation_id: Compute_Get_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/get-compute
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

## 1. Sizing check before a busy DAG run

An engineer is about to schedule a much larger set of Airflow DAGs than usual and wants to know how much headroom the environment already has. They read the compute configuration to see the current node size and the minimum and maximum node count the environment can scale to before deciding whether a change is needed.

## 2. Diagnosing a version-related failure

A task in an Apache Airflow job starts failing with an error that looks tied to a specific Airflow or Python version. Before opening a support case, the engineer checks the environment's compute configuration to confirm exactly which Apache Airflow version and Python version the environment is running.

## 3. Confirming the shutdown policy before relying on uptime

A team wants to know whether an Apache Airflow job's environment will stay running between scheduled runs or shut down after inactivity, since that affects how long the first run after a gap will take. They read the compute configuration to see the current shutdown policy and availability zone setting.
