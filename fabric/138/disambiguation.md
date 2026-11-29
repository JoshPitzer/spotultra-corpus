---
plane: Fabric
spotultra_id: "138"
operation_id: Environment_Stop_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/stop
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/stop?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

## Commonly confused with

### Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

This reads the environment's compute configuration rather than changing its run state.

Choose Fabric 133 when: the goal is to inspect compute sizing or version details.
Choose this operation when: the goal is to stop a running environment.

### Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

This deploys a requirements file to a started environment rather than stopping it.

Choose Fabric 134 when: the goal is to install or update Python packages while the environment is running.
Choose this operation when: the goal is to shut the environment down.

### Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

This lists installed libraries rather than changing the environment's run state.

Choose Fabric 135 when: the goal is to see which Python libraries are installed.
Choose this operation when: the goal is to stop the environment.

### Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

This reads environment variables, configuration overrides, and triggerer status rather than stopping the environment.

Choose Fabric 136 when: the goal is to read the environment's current settings.
Choose this operation when: the goal is to bring the environment down.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

This is the opposite action: it starts a stopped environment.

Choose Fabric 137 when: the goal is to bring a stopped environment up.
Choose this operation when: the goal is to shut down a running environment.

### Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

This changes environment variables, configuration overrides, or triggerer status rather than the environment's run state.

Choose Fabric 139 when: the goal is to change settings values.
Choose this operation when: the goal is to stop the environment.

### Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

This reads the environment's current run status rather than changing it.

Choose Fabric 140 when: the goal is to check whether the environment is starting, started, stopping, stopped, upgrading, or failed.
Choose this operation when: the goal is to actively stop a running environment.
