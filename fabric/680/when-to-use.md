---
plane: Fabric
spotultra_id: "680"
operation_id: Compute_Update_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/update-apache-airflow-job-compute
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateCompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 680 — Compute_Update_Apache_Airflow_Job_Compute_(beta)

## Use this when

- You need to change the node size or autoscaling limits of an Apache Airflow job's compute environment.
- You are scaling an Airflow environment up for heavier DAG workloads or down to reduce cost.
- You are prepared to work with a beta API that may change.
