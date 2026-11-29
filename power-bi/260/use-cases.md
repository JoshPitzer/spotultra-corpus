---
plane: PowerBI
spotultra_id: "260"
operation_id: Pipelines_GetPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 260 — Pipelines_GetPipelineOperation

## 1. Diagnosing a failed deployment

A deployment to production failed and the team needs to know which artifact caused it. Getting the operation's details reveals the execution plan, and within it the specific step whose status is Failed along with its error details.

## 2. Polling a running deployment for completion

A deployment is still executing and a coordinator wants to know when it finishes. Getting the operation by id, repeated until the status moves from Executing to Succeeded or Failed, tracks the deployment to completion.

## 3. Confirming exactly what a promotion changed

After a deployment completes, a reviewer wants to see, artifact by artifact, what was newly created, what was overwritten, and what was left unchanged. Getting the operation's execution plan lists each deployed artifact along with its pre-deployment diff state.
