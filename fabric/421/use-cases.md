---
plane: Fabric
spotultra_id: "421"
operation_id: LivySessions_ListLivySessions
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 421 — LivySessions_ListLivySessions

## 1. Reviewing recent Spark activity on a Lakehouse

A data engineer wants to see every notebook run, Spark batch job, and Jupyter session that has executed against a particular Lakehouse recently, including their current state. Listing the Lakehouse's Livy sessions returns that full activity history in one place.

## 2. Investigating a failed or cancelled Spark job

After a scheduled Spark job against a Lakehouse fails, an engineer needs to find it among recent sessions and inspect its timing and resource allocation. Listing the Lakehouse's Livy sessions surfaces the failed session alongside its submission, queued, running, and total duration details.

## 3. Monitoring Spark resource usage over time

A platform team wants to track how much driver and executor memory and how many cores recent Spark sessions against a Lakehouse have consumed, to plan capacity. Paging through the Lakehouse's Livy session list provides the resource allocation fields for every recent session.
