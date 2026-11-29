---
plane: Fabric
spotultra_id: "123"
operation_id: Items_CreateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 123 — Items_CreateApacheAirflowJob

## 1. Standing up a new Apache Airflow job for a project

A team starting a new data orchestration project needs a fresh Apache Airflow job in their workspace to hold their pipeline logic. Creating the job with a display name and description gives them a starting point they can then configure further.

## 2. Creating a job already placed in the right folder

A workspace owner organizes items into folders and wants a new Apache Airflow job to land directly in the correct folder instead of the workspace root. Supplying the folder's ID at creation time puts the job exactly where it belongs from the start.

## 3. Creating a fully configured job in one step

An engineer already has an Airflow configuration ready to go and wants to avoid a separate configuration step after creation. Supplying the definition payload as part of the create request produces a job that's created and configured in a single call.
