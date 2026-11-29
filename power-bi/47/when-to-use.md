---
plane: PowerBI
spotultra_id: "47"
operation_id: Pipelines_UpdateUserAsAdmin
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 47 — Pipelines_UpdateUserAsAdmin

## Use this when

- A tenant admin needs to grant someone access to a deployment pipeline the admin doesn't personally manage.
- A tenant admin is reassigning ownership of a deployment pipeline after its previous owner left the organization and needs to add a new admin.
- A tenant admin is remediating an access gap found during a governance review by adding the correct principal to a pipeline.
- A tenant admin needs to grant a service principal access to a pipeline that belongs to another team's automated deployment process.
- A tenant admin is standardizing access across pipelines in the organization and needs to add the same group to several pipelines they don't own.
- The person names the user by email address or sign-in name. Fabric 36 makes the same kind of grant but takes only the principal's Microsoft Entra object ID.
