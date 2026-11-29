---
plane: Fabric
spotultra_id: "134"
operation_id: Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)
capability: apache-airflow-job/environment/deploy-requirements
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

## Commonly confused with

### Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

This reads the environment's compute configuration rather than installing packages.

Choose Fabric 133 when: the goal is to see the environment's pool template, node size, or scalability settings.
Choose this operation when: the goal is to install or update the Python packages available to the environment.

### Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

This lists the libraries already installed in the environment rather than deploying new ones.

Choose Fabric 135 when: the goal is to see which packages are currently installed before deciding what to deploy.
Choose this operation when: the goal is to actually install or update the requirements, not just view what's already there.

### Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

This reads the environment's settings — environment variables, Airflow configuration overrides, triggerer status — rather than deploying requirements.

Choose Fabric 136 when: the goal is to read the environment's current settings.
Choose this operation when: the goal is to deploy a Python requirements file, not read settings.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

This starts the environment rather than deploying requirements to it; the environment must already be started before requirements can be deployed.

Choose Fabric 137 when: the goal is to bring a stopped environment into the Started state.
Choose this operation when: the environment is already started and the goal is to deploy a requirements file to it.

### Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

This stops the environment rather than deploying requirements to it.

Choose Fabric 138 when: the goal is to shut down a running environment.
Choose this operation when: the goal is to deploy a Python requirements file to a running environment.

### Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

This changes environment variables, Airflow configuration overrides, or triggerer status rather than deploying Python packages.

Choose Fabric 139 when: the goal is to change environment variables, configuration overrides, or triggerer status.
Choose this operation when: the goal is to install or update Python packages via a requirements file.

### Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

This retrieves the environment's overall run status rather than deploying requirements.

Choose Fabric 140 when: the goal is to check whether the environment is currently starting, started, stopping, stopped, upgrading, or failed.
Choose this operation when: the goal is to deploy a Python requirements file to the environment.
