---
plane: Fabric
spotultra_id: "34"
operation_id: DeploymentPipelines_GetDeploymentPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

## 1. Diagnosing a failed deployment

A deployment to production failed and the team needs to know which item caused it. Getting the operation's details reveals the execution plan, and within it the specific step whose status is Failed along with its error details.

## 2. Polling a long deployment for completion

A large deployment is still executing and a coordinator wants to know when it finishes. Getting the operation by id, repeated until the status moves from Running to Succeeded or Failed, tracks the deployment to completion.

## 3. Confirming exactly what a promotion changed

After a deployment completes, a reviewer wants to see, item by item, what was newly created, what was overwritten, and what was left unchanged. Getting the operation's execution plan lists each deployed item along with its pre-deployment diff state.
