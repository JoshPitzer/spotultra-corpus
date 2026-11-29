---
plane: Fabric
spotultra_id: "596"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 596 — LivySessions_List_Livy_Sessions_(beta)

## Use this when

- You need to filter a workspace's Livy sessions by submitted time, end time, submitting user, or state, rather than retrieving the full unfiltered list.
- You want only sessions in a specific state (for example only `Failed` or only `InProgress`) across the whole workspace.
- You want to see only the sessions a particular user submitted, across all Spark-capable items in a workspace.
- You want sessions submitted or ended within a specific UTC time window, across a whole workspace.
- You are evaluating this beta filtering contract in a development or test setting before deciding whether to depend on it.
