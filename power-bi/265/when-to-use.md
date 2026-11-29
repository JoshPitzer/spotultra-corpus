---
plane: PowerBI
spotultra_id: "265"
operation_id: Pipelines_GetPipelineUsers
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 265 — Pipelines_GetPipelineUsers

## Use this when

- Someone wants to see everyone who currently has access to a Power BI deployment pipeline they manage.
- Someone is about to grant or remove a user's access to a pipeline and wants to check the current list first.
- Someone wants to confirm that a colleague, group, or service principal was added to a pipeline correctly.
- Someone is reviewing a deployment pipeline's access before handing it off to another team.
- Someone needs to find the identifier of an existing user or app on a pipeline in order to remove their access.
