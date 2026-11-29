---
plane: Fabric
spotultra_id: "268"
operation_id: Staging_Get_Spark_Compute_(beta)
capability: spark/staging-spark-compute/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 268 — Staging_Get_Spark_Compute_(beta)

## 1. Keeping an existing staging-review integration running on the beta contract

A tool that reviews staged environment changes before publish was built against the beta `EnvironmentSparkComputePreview` shape before the stable version's list-based `sparkProperties` existed. Calling this operation with `beta=true` keeps that tool working with the dictionary-based response it already parses.

## 2. Evaluating the beta staged-compute response before migrating

A developer maintaining an integration against staged Spark compute settings wants to see exactly what the beta contract currently returns — including the free-form memory strings and object-based `sparkProperties` — before planning a migration to the stable contract. Calling this operation surfaces that beta response.

## 3. Reading staged compute mid-migration off the dictionary format

An engineer is partway through migrating an integration off the deprecated dictionary-based `sparkProperties` format and still needs to read an environment's staged Spark compute in that older shape during the transition. This operation returns exactly that shape.
