---
plane: Fabric
spotultra_id: "421"
operation_id: LivySessions_ListLivySessions
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 421 — LivySessions_ListLivySessions

## Use this when

- You want to see every Spark job — notebook run, Spark batch, or Jupyter session — that has executed against a specific Lakehouse.
- You need to check the current state (running, succeeded, failed, cancelled) of Spark jobs tied to a Lakehouse.
- You're reviewing how much compute (driver/executor memory and cores) recent Spark sessions on a Lakehouse consumed.
- You want to see who submitted Spark jobs against a Lakehouse and how long each one ran.
- You're paging through a Lakehouse's Spark job history for monitoring or troubleshooting.
