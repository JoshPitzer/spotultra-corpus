---
plane: Fabric
spotultra_id: "266"
operation_id: Staging_GetSparkCompute
capability: spark/staging-spark-compute/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 266 — Staging_GetSparkCompute

## 1. Reviewing a pending compute change before publishing

A data engineer just staged a change to an environment's executor sizing and wants to double-check it looks correct before triggering a publish. Reading the staged Spark compute confirms the exact values that will go live.

## 2. Comparing staged versus published compute settings

A workspace owner wants to understand what will actually change once a pending publish goes through. Reading the staged Spark compute and comparing it against the environment's published settings shows the delta.

## 3. Verifying a staged Spark property before publish

An administrator recently staged an update to a Spark property (or an instance pool change) and needs to confirm it was saved as intended. Reading the staged Spark compute returns the current staged values for review.
