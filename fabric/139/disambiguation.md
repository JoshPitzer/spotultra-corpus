---
plane: Fabric
spotultra_id: "139"
operation_id: Settings_Update_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/update-settings
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

## Commonly confused with

### Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

This reads compute sizing and version details rather than changing environment variables, configuration overrides, or triggerer status.

Choose Fabric 133 when: the goal is to see compute configuration.
Choose this operation when: the goal is to change environment variables, configuration overrides, or triggerer status.

### Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

This installs Python packages via a requirements file rather than changing environment variables, configuration overrides, or triggerer status.

Choose Fabric 134 when: the goal is to install or update Python packages.
Choose this operation when: the goal is to change environment variables, Airflow configuration overrides, or triggerer status.

### Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

This lists installed Python libraries rather than changing environment settings.

Choose Fabric 135 when: the goal is to see which Python libraries are installed.
Choose this operation when: the goal is to change the environment's settings.

### Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

This only reads the current settings rather than changing them.

Choose Fabric 136 when: the goal is to view the current environment variables, configuration overrides, or triggerer status without changing anything.
Choose this operation when: the goal is to change one or more of those settings.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

This starts the environment rather than changing its settings.

Choose Fabric 137 when: the goal is to bring a stopped environment up.
Choose this operation when: the goal is to change environment variables, configuration overrides, or triggerer status.

### Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

This stops the environment rather than changing its settings.

Choose Fabric 138 when: the goal is to shut down a running environment.
Choose this operation when: the goal is to change environment variables, configuration overrides, or triggerer status.

### Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

This retrieves the environment's overall run status rather than changing its settings.

Choose Fabric 140 when: the goal is to check whether the environment is starting, started, stopping, stopped, upgrading, or failed.
Choose this operation when: the goal is to change environment variables, configuration overrides, or triggerer status.
