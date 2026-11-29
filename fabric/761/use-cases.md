---
plane: Fabric
spotultra_id: "761"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: data-factory/copy-job/list-execute-instances
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 761 — BackgroundJobs_ListExecuteJobInstances

## 1. Reviewing last night's runs

An operator lists the copy job's runs with fabric/761, spots one with status `Failed`, and opens that run with fabric/762 to read its `failureReason`.

## 2. Avoiding overlapping runs

Before starting a manual load with fabric/815, a script lists the runs with fabric/761 and checks that none is `NotStarted` or `InProgress`.

## 3. Auditing a scheduled copy job

A team confirms that the schedule created with fabric/816 is actually firing by listing runs with fabric/761 and checking that recent instances have a scheduled `invokeType`.
