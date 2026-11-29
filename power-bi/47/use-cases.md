---
plane: PowerBI
spotultra_id: "47"
operation_id: Pipelines_UpdateUserAsAdmin
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 47 — Pipelines_UpdateUserAsAdmin

## 1. Reassigning a pipeline after its owner leaves

A deployment pipeline's owner has left the organization and no longer has admin rights, leaving the pipeline effectively unmanaged. A tenant admin grants a new owner access on the pipeline through the admin API without needing to be a member of it first.

## 2. Fixing an access gap found during a review

A governance review turns up a deployment pipeline that a particular team should have access to but doesn't. A tenant admin grants the right group access directly, closing the gap without routing the request through the pipeline's existing admins.

## 3. Granting access to a pipeline the admin doesn't own

To unblock an automated deployment, a tenant admin has to grant a service principal access to a deployment pipeline that is part of another team's release process. Because the admin makes the grant with admin rights, it goes through even though the admin holds no personal role on that pipeline.
