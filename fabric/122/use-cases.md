---
plane: Fabric
spotultra_id: "122"
operation_id: Items_ListApacheAirflowJobs
capability: apache-airflow-job/apache-airflow-job/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 122 — Items_ListApacheAirflowJobs

## 1. Auditing a workspace's Apache Airflow jobs

A workspace owner wants a full picture of every Apache Airflow job currently sitting in their workspace, including jobs tucked away in subfolders. Listing all jobs recursively gives them the display names, descriptions, and IDs they need to review what's there and decide whether anything should be cleaned up.

## 2. Checking for a name collision before creating a job

Someone is about to set up a new Apache Airflow job and wants to avoid creating a duplicate with the same name. Listing the existing jobs in the workspace lets them scan the current display names before deciding on the new job's name.

## 3. Finding a job's ID to act on it later

A person knows the display name of an Apache Airflow job but not its ID, and they need the ID to look up, change, or remove that job. Listing the jobs in the workspace surfaces the matching job's ID so they can use it in a follow-up call.
