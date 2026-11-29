---
plane: Fabric
spotultra_id: "140"
operation_id: Environment_Get_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

## 1. Confirming an environment is up before scheduling work

Before triggering a DAG run manually, an engineer checks the environment's status to confirm it shows Started rather than Stopped or Starting, so the run doesn't fail against an environment that isn't ready.

## 2. Polling after requesting a start or stop

After asking an environment to start, an engineer checks its status periodically to see when it moves from Starting to Started, so they know when it's safe to proceed with the next step.

## 3. Spotting a failed environment early

An operations engineer periodically checks the status of an Apache Airflow job's environment to catch a Failed state early, before it causes a run to be missed, rather than discovering the problem only when a scheduled DAG doesn't execute.
