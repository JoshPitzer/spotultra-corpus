---
plane: Fabric
spotultra_id: "929"
operation_id: LivySessions_GetNotebookDriverLog
capability: notebook/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 929 — LivySessions_GetNotebookDriverLog

## Use this when

- A notebook run on Spark failed and you need the error and the cell line that caused it.
- The run says only that its statements failed, or that the session was cancelled.
- You need what the code printed during a run.
- You want Spark's own messages for a notebook session.
