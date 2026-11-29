---
plane: PowerBI
spotultra_id: "266"
operation_id: Pipelines_UpdatePipelineUser
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 266 — Pipelines_UpdatePipelineUser

## Use this when

- Someone wants to give a colleague access to a Power BI deployment pipeline they own or manage.
- Someone is setting up a new deployment pipeline and needs to add its first admins.
- Someone wants to grant a service principal access so an automated process can promote content through the pipeline's stages.
- Someone wants to give a security group shared access to a pipeline rather than adding each member individually.
- Someone is expanding a deployment pipeline's team and needs to add another admin.
- The person names the user by email address or sign-in name. Fabric 36 makes the same kind of grant but takes only the principal's Microsoft Entra object ID.
