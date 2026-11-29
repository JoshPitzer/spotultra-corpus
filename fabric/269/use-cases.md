---
plane: Fabric
spotultra_id: "269"
operation_id: Staging_Update_Spark_Compute_(beta)
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 269 — Staging_Update_Spark_Compute_(beta)

## 1. Keeping an existing staging-update integration running on the beta contract

An automation that stages Spark compute changes was built against the beta request shape before the stable version's list-based `sparkProperties` existed. Calling this operation with `beta=true` keeps that automation's dictionary-based property updates working as expected.

## 2. Removing a staged Spark property via the beta contract

An administrator working through an integration still on the beta contract needs to remove a Spark property from an environment's staged configuration. Submitting an update with that property's value set to null in the `sparkProperties` object deletes it from staging.

## 3. Adjusting staged compute sizing while mid-migration off the beta shape

A team is partway through migrating its staging-update tooling off the deprecated dictionary-based `sparkProperties` format and still needs to change driver or executor sizing in that older request shape during the transition. This operation accepts exactly that shape.
