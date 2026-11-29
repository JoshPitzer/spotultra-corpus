---
plane: Fabric
spotultra_id: "264"
operation_id: Items_PublishEnvironment
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 264 — Items_PublishEnvironment

## 1. Publishing new libraries after staging them

A data engineer has just used the update-definition operation to stage a new custom Python library into an environment and now needs those changes to actually apply so Spark jobs pick them up. Calling this operation with `beta=false` triggers the publish and moves the staged changes into the live environment.

## 2. Automating environment deployment in a release pipeline

A CI/CD pipeline builds and stages an environment's definition, then needs to publish it as the final deployment step using the supported, non-deprecated contract. Calling this operation with `beta=false` completes the deployment using the stable release API.

## 3. Tracking a long-running publish to completion

An environment has a large set of libraries, so publishing takes a while and the API responds with `202 Accepted` rather than completing immediately. The caller uses the returned `Location` and `x-ms-operation-id` to poll the operation status until the publish finishes.
