---
plane: Fabric
spotultra_id: "611"
operation_id: LivySessions_ListLivySessions
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 611 — LivySessions_ListLivySessions

## Use this when

- You want to see every run history entry for one specific Spark job definition.
- You need to check whether the most recent run of a particular Spark job definition succeeded, failed, or is still in progress.
- You're building a run-history view for a single Spark job definition item.
- You want the compute sizing (driver/executor cores and memory) that was used for past runs of one Spark job definition.
- You need to page through a long run history for a Spark job definition that has been executed many times.
- You want to see who submitted past runs of a specific Spark job definition and when they ran.
