---
plane: Fabric
spotultra_id: "130"
operation_id: Items_DeleteApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 130 — Items_DeleteApacheAirflowJob

## 1. Cleaning up a retired pipeline's job

A team retires a data pipeline and no longer needs the Apache Airflow job that ran it. Deleting the job by its ID removes the leftover item from the workspace so it stops cluttering the inventory.

## 2. Removing a job with the option to recover it

An administrator wants an unused Apache Airflow job gone but isn't fully certain it won't be needed again soon. Deleting it without setting `hardDelete` performs a soft delete, leaving open the possibility of recovering it later if the item type supports that.

## 3. Permanently purging a job that must not come back

A workspace owner needs to permanently remove an Apache Airflow job — for example one that was misconfigured with sensitive settings — and wants no chance of it being restored. Deleting it with `hardDelete` set to true performs an irrecoverable removal.
