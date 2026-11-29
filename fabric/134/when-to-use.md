---
plane: Fabric
spotultra_id: "134"
operation_id: Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)
capability: apache-airflow-job/environment/deploy-requirements
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

## Use this when

- You need to install a new Python package so a DAG in your Apache Airflow job can use it.
- You have a requirements file already staged in the job and want to deploy it to update the environment's installed packages.
- You want to send the contents of a requirements file directly in the request instead of referencing a file already stored in the job.
- You're upgrading the version of a library your DAGs depend on and need to push the updated requirements to the environment.
- You're setting up a new set of dependencies for an Apache Airflow job before running DAGs that rely on them.
