---
plane: Fabric
spotultra_id: "815"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: data-factory/copy-job/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 815 — BackgroundJobs_RunOnDemandExecute

## 1. Running and following a copy job

An orchestration script starts the copy job with fabric/815, then polls the job instance from the `Location` header with fabric/762, waiting the `Retry-After` interval between checks, until the run reaches a terminal status.

## 2. Rerunning after a failure

fabric/761 shows last night's scheduled run failed; fabric/762 reports `isRetriable` true. After the source is fixed, an operator starts a new run with fabric/815.

## 3. Testing after a definition change

An engineer updates the copy job with fabric/174, starts one run with fabric/815, and checks the outcome with fabric/762 before creating a schedule with fabric/816.
