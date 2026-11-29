---
plane: Fabric
spotultra_id: "423"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 423 — LivySessions_List_Livy_Sessions_(beta)

## Use this when

- You want to list a Lakehouse's Spark sessions filtered to a specific state, such as only the ones that failed or are still in progress.
- You need Livy sessions submitted or ended within a specific date/time window, without filtering the full history yourself after the fact.
- You want to see only the Spark sessions submitted by a particular user, identified by their ID.
- You're comfortable using a Beta-release API that may change, in exchange for server-side filtering on a Lakehouse's Spark session list.
- You're building a monitoring view that narrows a Lakehouse's Livy session list by combining date range, submitter, and state filters in one call.
