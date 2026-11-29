---
plane: Fabric
spotultra_id: "598"
operation_id: CustomPools_CreateWorkspaceCustomPool
capability: spark/custom-pools/create
method: POST
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 598 — CustomPools_CreateWorkspaceCustomPool

## 1. Provisioning dedicated compute for a new data engineering team

A workspace admin is onboarding a new team that needs its own Spark pool separate from the Starter Pool, sized for memory-intensive transformations. Calling this operation with the desired node family, node size, and autoscale range creates that dedicated pool.

## 2. Setting up a pool tuned for a large batch workload

An engineer expects a large nightly batch job and wants a pool with a higher maximum node count than the default. They create a new custom pool with autoscale bounds and dynamic executor allocation limits matched to the expected job size.

## 3. Standardizing pool configuration across a project's workspaces

A platform team wants every workspace supporting a project to have an identically configured Spark pool. They call this operation in each workspace with the same name, node settings, and scaling configuration.
