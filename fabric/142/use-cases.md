---
plane: Fabric
spotultra_id: "142"
operation_id: Files_Get_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 142 — Files_Get_Apache_Airflow_Job_File_(beta)

## 1. Reviewing a DAG before editing it

An engineer wants to see the current content of a DAG file before making a change to it, so they know exactly what version they are starting from. Downloading the file by its path in `dags/` gives them the exact current content.

## 2. Verifying an upload

After uploading a plugin file to an Apache Airflow job, someone wants to confirm it arrived intact and with the right content. Fetching the file back by path lets them compare it against what was sent.

## 3. Auditing a workflow's scripts

A reviewer needs to inspect the contents of a specific script stored in `plugins/` as part of a compliance or security check. Retrieving the file by path returns its content for inspection without altering anything.
