---
plane: Fabric
spotultra_id: "267"
operation_id: Staging_UpdateSparkCompute
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 267 — Staging_UpdateSparkCompute

## 1. Resizing executors before a publish

A data engineer needs more executor memory for an upcoming heavy workload and wants to increase it without immediately affecting the environment's live, published configuration. Updating the staged Spark compute changes the executor sizing in staging, ready for review before publish.

## 2. Removing an obsolete Spark property

An administrator notices a Spark property staged for an environment is no longer needed. Updating the staged Spark compute with that property's value set to null removes it from the staged configuration.

## 3. Switching an environment's staged instance pool

A team is migrating a Spark environment to a different compute pool and wants to test the change in staging first. Updating the staged Spark compute to point at the new instance pool lets them verify the change before publishing it.
