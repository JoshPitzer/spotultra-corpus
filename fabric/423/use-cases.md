---
plane: Fabric
spotultra_id: "423"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 423 — LivySessions_List_Livy_Sessions_(beta)

## 1. Finding all failed Spark jobs in a time window

A data engineer wants to see every Spark session on a Lakehouse that failed within a specific week, without manually filtering a full session list. Using the state filter set to `Failed` together with `submittedDateTime` and `endDateTime` bounds returns just the matching sessions.

## 2. Auditing one user's Spark job submissions

A team lead wants to review every Spark session a particular team member submitted against a Lakehouse. Filtering the list by `submitter.Id` returns only that user's sessions, sorted by the platform's normal ordering.

## 3. Building a live dashboard of currently running jobs

A monitoring dashboard needs to show only the Spark sessions currently in progress on a Lakehouse, refreshed periodically. Filtering the list by `state=InProgress` returns just the active sessions each time the dashboard polls.
