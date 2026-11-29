---
plane: Fabric
spotultra_id: "680"
operation_id: Compute_Update_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/update-apache-airflow-job-compute
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateCompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 680 — Compute_Update_Apache_Airflow_Job_Compute_(beta)

## 1. Scaling up an Airflow environment for a heavier workload

A data engineer's Apache Airflow DAGs have grown more resource-intensive, so they increase the
environment's node size and maximum node count to give the scheduler and workers more headroom.

## 2. Reducing cost on an idle Airflow job

A platform administrator notices an Apache Airflow job environment is over-provisioned for its
actual workload and lowers the node size and autoscaling range to reduce capacity consumption.
