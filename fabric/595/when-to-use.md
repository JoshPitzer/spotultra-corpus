---
plane: Fabric
spotultra_id: "595"
operation_id: LivySessions_ListLivySessions
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 595 — LivySessions_ListLivySessions

## Use this when

- You want to see every Spark session or batch job running or completed across a whole workspace, regardless of whether it came from a notebook, a lakehouse, or a spark job definition.
- You are monitoring workspace-wide Spark activity and need a single call that covers all Spark-capable items rather than checking each item individually.
- You need each session's state, submitter, timing, and source item in one listing to investigate workspace-level Spark usage or failures.
- You are building a dashboard or report of Spark job history for an entire workspace.
- You need to page through a large number of Livy sessions in a busy workspace using a continuation token.
