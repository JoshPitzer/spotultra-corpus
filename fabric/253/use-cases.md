---
plane: Fabric
spotultra_id: "253"
operation_id: Published_Get_Spark_Compute_(beta)
capability: spark/published/get-spark-compute
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 253 — Published_Get_Spark_Compute_(beta)

## 1. Keeping an existing integration running on the beta contract

A team built an automation against the beta `EnvironmentSparkComputePreview` shape before the stable version's list-based `sparkProperties` existed, and hasn't migrated its parsing logic yet. Calling this operation with `beta=true` keeps that automation working with the dictionary-based response it already expects.

## 2. Evaluating the beta response shape before migrating

A developer maintaining an integration against Spark compute settings wants to see exactly what the beta contract currently returns — including the free-form memory strings and object-based `sparkProperties` — before planning a migration to the stable contract. Calling this operation surfaces that beta response.

## 3. Reading compute settings mid-migration off the dictionary format

An engineer is partway through migrating an integration off the deprecated dictionary-based `sparkProperties` format and still needs to read an environment's published Spark compute in that older shape during the transition. This operation returns exactly that shape.
