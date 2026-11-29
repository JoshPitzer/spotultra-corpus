---
plane: PowerBI
spotultra_id: "265"
operation_id: Pipelines_GetPipelineUsers
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 265 — Pipelines_GetPipelineUsers

## 1. Checking who has access before handing off a pipeline

A pipeline owner is about to transfer ownership of a Power BI deployment pipeline to another team and wants to see everyone currently listed with access first. Listing the pipeline's users shows the current set of people, groups, and apps before the handoff.

## 2. Confirming a new user was added correctly

An administrator just granted a colleague access to a deployment pipeline and wants to verify the grant took effect. Listing the pipeline's users shows the colleague's identifier and access right alongside everyone else already on the pipeline.

## 3. Finding a user to remove from a pipeline

Someone needs to remove a security group's access from a deployment pipeline but first needs its exact identifier. Listing the pipeline's users surfaces the group's object ID so the removal can target the right entry.
