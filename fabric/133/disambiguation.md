---
plane: Fabric
spotultra_id: "133"
operation_id: Compute_Get_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/get-compute
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

## Commonly confused with

### Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

This deploys a Python requirements file to the job's environment rather than reading its compute configuration.

Choose Fabric 134 when: the goal is to install or update the Python packages available to the Apache Airflow job's environment.
Choose this operation when: the goal is only to read the environment's current pool template, node size, scalability, version, or shutdown policy.

### Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

This lists the libraries currently installed in the environment rather than its compute configuration.

Choose Fabric 135 when: the goal is to see which Python libraries are installed in the environment.
Choose this operation when: the goal is to see the compute sizing, scalability, and version details of the environment, not its installed libraries.

### Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

This retrieves the environment's settings — environment variables, Airflow configuration overrides, and triggerer status — rather than its compute configuration.

Choose Fabric 136 when: the goal is to read environment variables, Airflow configuration overrides, or the triggerer status.
Choose this operation when: the goal is to read compute sizing and version details, not settings values.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

This starts the environment rather than reading its compute configuration.

Choose Fabric 137 when: the goal is to bring a stopped environment up so the job can run.
Choose this operation when: the goal is only to inspect the environment's current compute configuration, regardless of whether it is running.

### Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

This stops the environment rather than reading its compute configuration.

Choose Fabric 138 when: the goal is to shut down a running environment.
Choose this operation when: the goal is only to inspect the environment's current compute configuration.

### Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

This changes the environment's settings rather than reading its compute configuration.

Choose Fabric 139 when: the goal is to change environment variables, Airflow configuration overrides, or the triggerer status.
Choose this operation when: the goal is only to read the environment's compute configuration, not change any settings.

### Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

This retrieves the environment's overall run status (such as Started or Stopped) rather than its compute configuration.

Choose Fabric 140 when: the goal is to know whether the environment is currently starting, started, stopping, stopped, upgrading, or failed.
Choose this operation when: the goal is to know the environment's compute sizing and version details, not its current run status.
