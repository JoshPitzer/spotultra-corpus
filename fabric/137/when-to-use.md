---
plane: Fabric
spotultra_id: "137"
operation_id: Environment_Start_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/start
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

## Use this when

- You need to bring up a stopped Apache Airflow job's environment before its DAGs can run.
- Your environment has shut down after a period of inactivity and you want it running again before scheduling new work.
- You need the environment started so you can deploy a requirements file to it, since deployment requires a started environment.
- You're preparing an Apache Airflow job ahead of a scheduled run and want its environment up in advance.
- You want to manually bring an environment online outside of its normal schedule to run a DAG on demand.
