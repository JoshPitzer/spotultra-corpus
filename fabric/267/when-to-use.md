---
plane: Fabric
spotultra_id: "267"
operation_id: Staging_UpdateSparkCompute
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 267 — Staging_UpdateSparkCompute

## Use this when

- You want to change an environment's driver or executor core/memory sizing before publishing the change.
- You need to switch which instance pool an environment's staged compute configuration uses.
- You want to turn on or adjust dynamic executor allocation for an environment ahead of publishing.
- You need to add, change, or delete a Spark property in an environment's staged compute configuration.
- You want to update an environment's staged Fabric runtime version.
- You're preparing a set of compute changes in staging to review before triggering a publish.
