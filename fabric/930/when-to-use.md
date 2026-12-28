---
plane: Fabric
spotultra_id: "930"
operation_id: LivySessions_GetSparkJobDefinitionDriverLog
capability: spark/spark-job-definition-livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 930 — LivySessions_GetSparkJobDefinitionDriverLog

## Use this when

- A Spark job failed and you need the error its code raised.
- The run gives only a general code, such as that the job failed during run time.
- You need what the job printed.
- You want Spark's own messages for one attempt of a job that was retried.
