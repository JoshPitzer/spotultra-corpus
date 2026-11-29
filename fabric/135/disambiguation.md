---
plane: Fabric
spotultra_id: "135"
operation_id: Requirements_List_Apache_Airflow_Job_Libraries_(beta)
capability: apache-airflow-job/environment/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

## Commonly confused with

### Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

This retrieves the environment's compute configuration — pool template, node size, scalability — rather than its installed libraries.

Choose Fabric 133 when: the goal is to see the environment's compute sizing or version details.
Choose this operation when: the goal is to see which Python libraries are installed.

### Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

This installs or updates libraries by deploying a requirements file rather than listing what's already installed.

Choose Fabric 134 when: the goal is to install a new library or change the installed set.
Choose this operation when: the goal is only to view what libraries are currently installed, not change them.

### Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

This reads environment variables, Airflow configuration overrides, and triggerer status rather than installed libraries.

Choose Fabric 136 when: the goal is to read environment variables or configuration overrides.
Choose this operation when: the goal is to see the environment's installed Python libraries.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

This starts the environment rather than listing its libraries.

Choose Fabric 137 when: the goal is to bring the environment up so a job can run.
Choose this operation when: the goal is to view the libraries currently installed in the environment.

### Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

This stops the environment rather than listing its libraries.

Choose Fabric 138 when: the goal is to shut down a running environment.
Choose this operation when: the goal is to view the libraries currently installed in the environment.

### Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

This changes environment variables, configuration overrides, or triggerer status rather than listing installed libraries.

Choose Fabric 139 when: the goal is to change settings values.
Choose this operation when: the goal is to see which Python libraries are installed.

### Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

This retrieves the environment's overall run status rather than its installed libraries.

Choose Fabric 140 when: the goal is to check whether the environment is starting, started, stopping, stopped, upgrading, or failed.
Choose this operation when: the goal is to see the list of libraries installed in the environment.
