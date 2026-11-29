---
plane: Fabric
spotultra_id: "595"
operation_id: LivySessions_ListLivySessions
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 595 — LivySessions_ListLivySessions

## 1. Reviewing all Spark activity in a workspace

A workspace administrator wants to see every Spark session and batch job that has run in a workspace recently, whether it originated from a notebook, a lakehouse, or a spark job definition, without checking each item separately.

## 2. Investigating a capacity or performance issue

A team suspects Spark jobs in a workspace are consuming more capacity than expected. Listing all Livy sessions across the workspace, with their durations and states, helps identify which jobs ran long or failed.

## 3. Building a workspace-level Spark usage report

An analyst wants to summarize Spark job counts, submitters, and outcomes across an entire workspace for a usage report, pulling the full list of Livy sessions in one place rather than aggregating per-item results.
