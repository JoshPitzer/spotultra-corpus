---
plane: Fabric
spotultra_id: "134"
operation_id: Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)
capability: apache-airflow-job/environment/deploy-requirements
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

## 1. Adding a new library a DAG needs

A data engineer writes a new DAG that calls a third-party API using a Python client library not yet installed in the job's environment. They deploy an updated requirements file listing the new package so the DAG can run without import errors.

## 2. Pushing a requirements file already staged in the job

A team keeps its `requirements.txt` alongside its DAGs in the Apache Airflow job. After editing that file to bump a package version, they deploy it by pointing at its existing path so the environment picks up the change.

## 3. Rolling out a dependency update across environments

An engineer needs to standardize the pandas and scikit-learn versions used across several Apache Airflow jobs. For each job, they submit the updated requirements content directly in the request body to bring the environment's installed packages in line with the new standard.
