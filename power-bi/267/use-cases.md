---
plane: PowerBI
spotultra_id: "267"
operation_id: Pipelines_DeletePipelineUser
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 267 — Pipelines_DeletePipelineUser

## 1. Offboarding a departing colleague from a pipeline

A pipeline owner learns a colleague who helped manage their Power BI deployment pipeline is leaving the team. Removing that colleague's access by their UPN takes away their admin rights on the pipeline right away.

## 2. Retiring a service principal's access

A service principal that used to promote content between pipeline stages is no longer needed. Removing its access by object ID cleanly revokes the automation's rights on the pipeline.

## 3. Undoing an access grant made to the wrong principal

An administrator granted access to the wrong security group by mistake. Removing that group's access by object ID reverses the mistake without touching anyone else's access on the pipeline.
