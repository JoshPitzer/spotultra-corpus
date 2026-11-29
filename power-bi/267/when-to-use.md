---
plane: PowerBI
spotultra_id: "267"
operation_id: Pipelines_DeletePipelineUser
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 267 — Pipelines_DeletePipelineUser

## Use this when

- Someone who left the team should no longer have access to a Power BI deployment pipeline they own or manage.
- Someone wants to revoke a service principal's access after retiring the automated process that used it.
- Someone added the wrong user, group, or app to a pipeline and needs to undo it.
- Someone is cleaning up a deployment pipeline's access list by removing people who no longer need it.
- Someone is offboarding a security group's shared access to a pipeline.
