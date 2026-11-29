---
plane: Fabric
spotultra_id: "132"
operation_id: Items_UpdateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 132 — Items_UpdateApacheAirflowJob

## 1. Renaming a job after a naming convention change

A workspace adopts a new naming convention for its items, and an existing Apache Airflow job's name no longer fits. Updating the job's `displayName` brings it in line with the new convention without recreating the job.

## 2. Adding a missing description to an existing job

A job was created without a description, and a teammate now struggles to tell what it's for. Updating the job's `description` fills in that missing context for anyone who looks at it later.

## 3. Correcting a typo in a job's name or description

Someone notices a spelling mistake in an Apache Airflow job's display name shortly after it was created. Updating the `displayName` field fixes the typo in place, leaving everything else about the job untouched.
