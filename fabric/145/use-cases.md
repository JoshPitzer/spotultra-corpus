---
plane: Fabric
spotultra_id: "145"
operation_id: Items_GetApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 145 — Items_GetApacheAirflowJobDefinition

## 1. Backing up a job's configuration before making risky changes

An engineer is about to make a significant change to an Apache Airflow job and wants a copy of its current configuration in case they need to roll back. Retrieving the job's definition captures its full current state as a set of parts they can save.

## 2. Reviewing a job's Airflow and compute settings

A team lead wants to confirm exactly what Airflow version, Python version, and compute pool a specific job is configured to use before relying on it for a production workflow. Retrieving the definition surfaces those settings inside the returned payload.

## 3. Exporting a job's definition to replicate it elsewhere

Someone wants to recreate an existing Apache Airflow job's configuration in a different workspace. Retrieving the source job's definition gives them the exact payload they can then use to configure the new job identically.
