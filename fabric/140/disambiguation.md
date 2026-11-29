---
plane: Fabric
spotultra_id: "140"
operation_id: Environment_Get_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

## Commonly confused with

### Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

This retrieves compute sizing and version details rather than the environment's current run status.

Choose Fabric 133 when: the goal is to see node size, scalability, or version details.
Choose this operation when: the goal is only to check whether the environment is currently starting, started, stopping, stopped, upgrading, or failed.

### Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

This deploys a requirements file to the environment rather than checking its run status.

Choose Fabric 134 when: the goal is to install or update Python packages.
Choose this operation when: the goal is only to check the environment's current status.

### Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

This lists installed Python libraries rather than the environment's run status.

Choose Fabric 135 when: the goal is to see which Python libraries are installed.
Choose this operation when: the goal is only to check whether the environment is running.

### Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

This reads environment variables, configuration overrides, and triggerer status rather than the environment's overall run status.

Choose Fabric 136 when: the goal is to read the environment's configured settings.
Choose this operation when: the goal is only to check whether the environment is currently running.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

This actively starts the environment rather than just reporting its current status.

Choose Fabric 137 when: the goal is to bring a stopped environment up.
Choose this operation when: the goal is only to check the environment's current status, not change it.

### Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

This actively stops the environment rather than just reporting its current status.

Choose Fabric 138 when: the goal is to shut down a running environment.
Choose this operation when: the goal is only to check the environment's current status, not change it.

### Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

This changes environment variables, configuration overrides, or triggerer status rather than reporting the environment's run status.

Choose Fabric 139 when: the goal is to change settings values.
Choose this operation when: the goal is only to check whether the environment is currently running.
