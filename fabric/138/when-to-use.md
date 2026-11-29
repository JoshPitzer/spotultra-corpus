---
plane: Fabric
spotultra_id: "138"
operation_id: Environment_Stop_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/stop
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/stop?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

## Use this when

- You want to shut down a running Apache Airflow job's environment when its scheduled DAGs are done for the day.
- You need to release the compute an environment is using because it isn't needed right now.
- You're pausing an Apache Airflow job for maintenance and want its environment brought down first.
- You want to manually stop an environment that would otherwise keep running under an always-on shutdown policy.
- You're wrapping up testing on a job and want to stop its environment rather than leave it running idle.
