---
plane: PowerBI
spotultra_id: "265"
operation_id: Pipelines_GetPipelineUsers
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 265 — Pipelines_GetPipelineUsers

## Commonly confused with

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

The same kind of listing but on the Fabric plane rather than Power BI.

Choose Fabric 35 when: the need is to list role assignments through the Fabric deployment pipeline API.
Choose this operation when: the need is to list users through the Power BI pipeline API for a pipeline the caller has access to.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users on ANY Power BI deployment pipeline in the tenant as a tenant-wide admin action, not scoped to only the pipelines this caller can access.

Choose PowerBI 46 when: the need is a tenant admin listing users on any Power BI deployment pipeline in the organization, including ones the caller has no direct access to.
Choose this operation when: the need is to list users on a pipeline the caller already has access to.

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

Adds a Fabric role assignment rather than listing Power BI pipeline users.

Choose Fabric 36 when: the need is to grant a principal a role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is to see the existing users on a Power BI deployment pipeline.

### PowerBI 266 — Pipelines_UpdatePipelineUser

Grants or updates a user's access on this pipeline rather than listing the existing users.

Choose PowerBI 266 when: the need is to grant or change a user's access right on this deployment pipeline.
Choose this operation when: the need is to see who already has access to this deployment pipeline.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants access as a tenant-wide admin action on any pipeline, not scoped to the caller's own accessible pipelines.

Choose PowerBI 47 when: the need is a tenant admin granting access to any Power BI deployment pipeline in the organization.
Choose this operation when: the need is to list the users on a pipeline the caller already has access to.

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

Removes a Fabric role assignment rather than listing Power BI pipeline users.

Choose Fabric 37 when: the need is to revoke a principal's role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is to see the existing users on a Power BI deployment pipeline.

### PowerBI 267 — Pipelines_DeletePipelineUser

Removes a user's access from this pipeline rather than listing the existing users.

Choose PowerBI 267 when: the need is to remove a user's, group's, or app's access from this deployment pipeline.
Choose this operation when: the need is to see who currently has access to this deployment pipeline.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access as a tenant-wide admin action on any pipeline.

Choose PowerBI 48 when: the need is a tenant admin removing access from any Power BI deployment pipeline in the organization.
Choose this operation when: the need is to list the users on a pipeline the caller already has access to.
