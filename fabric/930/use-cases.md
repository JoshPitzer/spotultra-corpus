---
plane: Fabric
spotultra_id: "930"
operation_id: LivySessions_GetSparkJobDefinitionDriverLog
capability: spark/spark-job-definition-livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 930 — LivySessions_GetSparkJobDefinitionDriverLog

## 1. Finding why a Spark job failed

A Spark job ends as failed with a general code. The session of the run leads to its driver log, and `stdout` ends with the error the script raised and its own words.

## 2. Comparing the attempts of a retried job

A job was tried again after a failure. Each attempt has its own session, so the log of each shows whether the same error came back.

## 3. Reading what a job printed

A job prints how many files it read. `stdout` shows these lines after the run.
