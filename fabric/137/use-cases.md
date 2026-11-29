---
plane: Fabric
spotultra_id: "137"
operation_id: Environment_Start_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/start
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

## 1. Bringing up an idle environment for an on-demand run

An environment shut down after an hour of inactivity, but a team member needs to run a DAG right now rather than waiting for the next scheduled trigger. They start the environment so it's ready before they kick off the run.

## 2. Preparing an environment before deploying requirements

An engineer needs to deploy an updated requirements file to a job's environment, but the environment is currently stopped and deployment requires it to be started. They start the environment first so the requirements deployment can proceed.

## 3. Warming up before a scheduled batch of DAGs

Ahead of a heavy scheduled batch of DAG runs, an operations engineer wants the environment already running rather than waiting for it to spin up when the schedule triggers. They start the environment in advance so the batch begins without startup delay.
