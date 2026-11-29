---
plane: PowerBI
spotultra_id: "48"
operation_id: Pipelines_DeleteUserAsAdmin
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 48 — Pipelines_DeleteUserAsAdmin

## Use this when

- A tenant admin needs to remove someone's access from a deployment pipeline the admin doesn't personally manage.
- A tenant admin is offboarding a departed employee's access to a pipeline that belongs to another team.
- A tenant admin is remediating an access finding from a governance review by removing a principal that shouldn't have pipeline access.
- A tenant admin needs to revoke a service principal's access to a pipeline after an incident, without going through that pipeline's own admins.
- A tenant admin is cleaning up stale access across pipelines in the organization that they don't personally own.
