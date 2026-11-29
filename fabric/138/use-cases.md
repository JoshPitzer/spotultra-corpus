---
plane: Fabric
spotultra_id: "138"
operation_id: Environment_Stop_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/stop
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/stop?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

## 1. Shutting down after the day's scheduled runs

A job's DAGs finish their scheduled runs for the day, and the environment's shutdown policy is set to always on. An operations engineer stops the environment manually so it isn't left running unnecessarily overnight.

## 2. Pausing an environment for maintenance

Before making a change elsewhere in a workspace that touches an Apache Airflow job, an engineer stops the job's environment so no DAGs execute during the maintenance window.

## 3. Cleaning up after testing

A developer has been running ad hoc DAGs against a test environment and is finished for the day. They stop the environment rather than leave it running idle, releasing the compute it was using.
