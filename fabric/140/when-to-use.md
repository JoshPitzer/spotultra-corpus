---
plane: Fabric
spotultra_id: "140"
operation_id: Environment_Get_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

## Use this when

- You want to check whether an Apache Airflow job's environment is currently running before scheduling a DAG on it.
- You just asked an environment to start or stop and want to confirm whether it has finished transitioning yet.
- You need to know if an environment has failed so you can investigate before more DAGs are scheduled against it.
- You want a quick status check on an environment without pulling its compute configuration, settings, or libraries.
- You're polling an environment's state to decide when it's safe to deploy requirements to it.
