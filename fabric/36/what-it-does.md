---
plane: Fabric
spotultra_id: "36"
operation_id: DeploymentPipelines_AddDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/grant
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

## Operation

POST `/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation grants a role assignment on a Fabric deployment pipeline to a principal — a user, security group, service principal, service principal profile, or the entire tenant. The role currently available is `Admin`, which enables administrative access to the deployment pipeline: managing its stages, assigning content, and running deployments between stages. The principal is given by its Microsoft Entra object ID. To grant a user access by sign-in name (email address), PowerBI 266 (`Pipelines_UpdatePipelineUser`) makes the same grant on the Power BI plane, and PowerBI 47 (`Pipelines_UpdateUserAsAdmin`) makes it as a tenant administrator.

The caller identifies the target deployment pipeline in the path and supplies the principal to grant (by ID and principal type) and the role to grant it in the request body. A successful call creates a new role assignment on that pipeline; it does not affect any assignment already held by other principals.

## What it returns or changes

This is a write: it changes the deployment pipeline's access by adding a new role assignment for the named principal. The response returns the created `DeploymentPipelineRoleAssignment`, echoing the assignment `id` (which matches the principal's ID), the `principal` that was granted the role, and the `role` assigned. The request body's `principal` field determines who is granted access, and `role` determines which deployment pipeline role they receive.

## Who can call it and at what scope

The effect is scoped to the single deployment pipeline named in the request path, not tenant-wide: the grant only affects that one pipeline's access. The caller must hold an *admin* role on that deployment pipeline, and must present the `Pipeline.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. No preview/beta flag or plan restriction is stated.
