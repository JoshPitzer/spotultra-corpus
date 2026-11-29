---
plane: PowerBI
spotultra_id: "48"
operation_id: Pipelines_DeleteUserAsAdmin
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 48 — Pipelines_DeleteUserAsAdmin

## 1. Offboarding a departed employee from a pipeline they don't own

A former employee still shows up with access on a deployment pipeline that belongs to a team the admin doesn't personally sit on. A tenant admin removes that user's access by UPN through the admin API without needing to be a member of the pipeline.

## 2. Remediating a finding from a governance review

A governance review flags a service principal that has access to a deployment pipeline it shouldn't. A tenant admin removes the service principal's access by its object ID, closing the finding directly.

## 3. Responding to a security incident involving a pipeline

After a security incident, a tenant admin needs to immediately revoke a compromised group's access to a deployment pipeline that belongs to another team. Removing the group's access as an admin takes effect without routing through the pipeline's own admins first.
