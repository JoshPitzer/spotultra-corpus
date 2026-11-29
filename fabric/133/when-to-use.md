---
plane: Fabric
spotultra_id: "133"
operation_id: Compute_Get_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/get-compute
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

## Use this when

- You want to know what node size an Apache Airflow job's environment is running on before deciding whether it needs more capacity.
- You need to check the current minimum and maximum node count configured for an environment's scalability.
- You're troubleshooting a slow or failing Airflow job and want to confirm which Apache Airflow and Python versions the environment is running.
- You want to confirm whether availability zones are enabled for a job's environment.
- You need to know an environment's shutdown policy — whether it stays always on or shuts down after an hour of inactivity — before relying on it to keep running.
- You're documenting the current compute setup of an Apache Airflow job as a baseline before requesting a change.
