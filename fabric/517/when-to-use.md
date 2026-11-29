---
plane: Fabric
spotultra_id: "517"
operation_id: LivySessions_GetLivySession
capability: notebook/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 517 — LivySessions_GetLivySession

## Use this when

- The ID of a specific Livy session on a notebook is already known and its current state or details need to be checked.
- Someone needs to confirm whether one particular notebook run has finished, and if so whether it succeeded, failed, or was cancelled.
- A monitoring or alerting flow already holds a session's `livyId` (for example, from a submission response) and needs to poll that one session for updated status.
- Someone needs the exact resource sizing (driver/executor memory and cores, executor count, dynamic allocation) that one known session used, without pulling the notebook's whole session history.
- A support investigation into one specific failed or cancelled run needs that session's cancellation reason and timing details.
