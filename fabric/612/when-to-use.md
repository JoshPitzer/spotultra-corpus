---
plane: Fabric
spotultra_id: "612"
operation_id: LivySessions_GetLivySession
capability: spark/spark-job-definition-livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 612 — LivySessions_GetLivySession

## Use this when

- You already know the Livy session ID and want that one run's full details.
- You need to check why a specific run of a Spark job definition was cancelled or failed.
- You want the exact compute sizing (driver/executor cores and memory) used by one particular run.
- You're following up on a run reported elsewhere (for example, in a monitoring alert) and need its full recorded properties.
- You need to confirm who submitted a specific run and when it started, ran, and ended.
