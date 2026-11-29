---
plane: Fabric
spotultra_id: "611"
operation_id: LivySessions_ListLivySessions
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 611 — LivySessions_ListLivySessions

## 1. Reviewing the run history of a Spark job definition

An engineer wants to see every past execution of a specific Spark job definition, including whether each run succeeded or failed. Listing that item's Livy sessions returns the full run history with state, timing, and submitter for each attempt.

## 2. Checking the compute used by recent runs

A team lead is investigating why a Spark job definition's runs have been slower lately and wants to see the driver and executor sizing used in recent runs. Listing the item's Livy sessions returns the compute configuration recorded for each run.

## 3. Paging through a long run history

An automation script needs to process the complete run history of a frequently executed Spark job definition, more than fits on one page. Using the returned `continuationToken` with repeated calls to this operation retrieves the full history in batches.
