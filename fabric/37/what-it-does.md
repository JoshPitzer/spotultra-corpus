---
plane: Fabric
spotultra_id: "37"
operation_id: DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

## Operation

DELETE `/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes an existing role assignment from a Fabric deployment pipeline, revoking the named principal's admin access to that pipeline. The principal — a user, security group, service principal, service principal profile, or the entire tenant — is identified by its principal ID in the path, alongside the ID of the deployment pipeline it was assigned to.

Once removed, that principal can no longer manage the pipeline's stages, content assignment, or deployments on the strength of this assignment. The call affects only the one named principal's assignment on the one named pipeline; it leaves every other principal's access on that pipeline untouched.

## What it returns or changes

This is a write: it changes the deployment pipeline's access by deleting the named principal's role assignment. A successful call returns a 200 OK with no response body. Nothing else about the pipeline or the principal is altered.

## Who can call it and at what scope

The effect is scoped to the single deployment pipeline and the single principal named in the request path, not tenant-wide: removing this assignment does not touch any other pipeline or any other principal's access. The caller must hold an *admin* role on that deployment pipeline, and must present the `Pipeline.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. No preview/beta flag or plan restriction is stated.
