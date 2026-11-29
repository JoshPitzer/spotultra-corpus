---
plane: PowerBI
spotultra_id: "266"
operation_id: Pipelines_UpdatePipelineUser
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 266 — Pipelines_UpdatePipelineUser

## Commonly confused with

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

The same kind of grant but on the Fabric plane rather than Power BI.

Choose Fabric 36 when: the need is to grant a principal a role assignment through the Fabric deployment pipeline API.
Choose this operation when: the need is to grant a user access through the Power BI pipeline API on a pipeline the caller has access to.

This operation takes a user's sign-in name (email address); Fabric 36 takes only the principal's Microsoft Entra object ID. Neither takes a group or a service principal by name: those need their object ID on both planes.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants access on ANY Power BI deployment pipeline in the tenant as a tenant-wide admin action, not scoped to a pipeline this caller already has access to.

Choose PowerBI 47 when: the need is a tenant admin granting access to any Power BI deployment pipeline in the organization, including ones the caller has no direct access to.
Choose this operation when: the need is to grant access to a pipeline the caller already has access to.

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

Lists Fabric role assignments rather than granting Power BI pipeline access.

Choose Fabric 35 when: the need is to see the existing role assignments on a Fabric deployment pipeline.
Choose this operation when: the need is to grant a principal access to a Power BI deployment pipeline.

### PowerBI 265 — Pipelines_GetPipelineUsers

Lists the pipeline's existing users rather than granting new access.

Choose PowerBI 265 when: the need is to see who already has access to this deployment pipeline.
Choose this operation when: the need is to grant a new user, group, or app access to this deployment pipeline.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users tenant-wide as an admin action rather than granting access.

Choose PowerBI 46 when: the need is a tenant admin listing users on any Power BI deployment pipeline in the organization.
Choose this operation when: the need is to grant access to a pipeline the caller already has access to.

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

Removes a Fabric role assignment rather than granting Power BI pipeline access.

Choose Fabric 37 when: the need is to revoke a principal's role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is to grant a principal access to a Power BI deployment pipeline.

### PowerBI 267 — Pipelines_DeletePipelineUser

Removes a user's access rather than granting it.

Choose PowerBI 267 when: the need is to remove a user's, group's, or app's access from this deployment pipeline.
Choose this operation when: the need is to grant access to this deployment pipeline.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access as a tenant-wide admin action rather than granting it.

Choose PowerBI 48 when: the need is a tenant admin removing access from any Power BI deployment pipeline in the organization.
Choose this operation when: the need is to grant access to a pipeline the caller already has access to.
