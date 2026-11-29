---
plane: Fabric
spotultra_id: "146"
operation_id: Items_UpdateApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 146 — Items_UpdateApacheAirflowJobDefinition

## 1. Deploying an updated pipeline configuration

A team edits an Apache Airflow job's configuration outside the workspace — for example, adding new Airflow requirements or changing the compute pool — and needs the change reflected in the actual job. Overriding the definition pushes the new configuration onto the job in one call.

## 2. Restoring a job from a saved definition

A previously captured backup of a job's definition needs to be reapplied after an unwanted change. Overriding the job's definition with the saved payload restores it to that earlier configuration.

## 3. Refreshing a job's metadata alongside its definition

As part of a deployment pipeline, a `.platform` file accompanies the new definition and should also update the job's own metadata. Overriding the definition with `updateMetadata` set to true applies both the new configuration and the metadata refresh in the same call.
