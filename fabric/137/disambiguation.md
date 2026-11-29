---
plane: Fabric
spotultra_id: "137"
operation_id: Environment_Start_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/start
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

## Commonly confused with

### Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

This reads the environment's compute configuration rather than changing its run state.

Choose Fabric 133 when: the goal is to inspect compute sizing or version details.
Choose this operation when: the goal is to start a stopped environment.

### Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

This deploys a requirements file to an environment that must already be started, rather than starting it.

Choose Fabric 134 when: the environment is already running and the goal is to install or update Python packages.
Choose this operation when: the environment is not yet started and needs to be brought up first.

### Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

This lists installed libraries rather than changing the environment's run state.

Choose Fabric 135 when: the goal is to see which Python libraries are installed.
Choose this operation when: the goal is to start the environment.

### Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

This reads environment variables, configuration overrides, and triggerer status rather than starting the environment.

Choose Fabric 136 when: the goal is to read the environment's current settings.
Choose this operation when: the goal is to bring the environment into a running state.

### Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

This is the opposite action: it stops a running environment.

Choose Fabric 138 when: the goal is to shut down a running environment.
Choose this operation when: the goal is to bring a stopped environment up.

### Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

This changes environment variables, configuration overrides, or triggerer status rather than the environment's run state.

Choose Fabric 139 when: the goal is to change settings values.
Choose this operation when: the goal is to start the environment.

### Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

This reads the environment's current run status rather than changing it.

Choose Fabric 140 when: the goal is to check whether the environment is starting, started, stopping, stopped, upgrading, or failed.
Choose this operation when: the goal is to actively start a stopped environment.
