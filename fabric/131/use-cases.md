---
plane: Fabric
spotultra_id: "131"
operation_id: Items_GetApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 131 — Items_GetApacheAirflowJob

## 1. Confirming a job's current details before acting on it

Someone is about to update or remove a specific Apache Airflow job and wants to confirm its current display name and description first, so they're certain they have the right item. Getting the job by its ID returns exactly the details needed to verify that.

## 2. Checking which folder a job lives in

A workspace owner is reorganizing items into folders and wants to know where a particular Apache Airflow job currently sits before deciding whether to move it. Getting the job returns its `folderId` along with its other properties.

## 3. Verifying a job's sensitivity label

A compliance-conscious user wants to check whether a specific Apache Airflow job currently carries a sensitivity label, and which one. Getting the job by its ID returns its `sensitivityLabel` if one is applied.
