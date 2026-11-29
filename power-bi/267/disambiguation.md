---
plane: PowerBI
spotultra_id: "267"
operation_id: Pipelines_DeletePipelineUser
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 267 — Pipelines_DeletePipelineUser

## Commonly confused with

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

The same kind of removal but on the Fabric plane rather than Power BI.

Choose Fabric 37 when: the need is to revoke a principal's role assignment through the Fabric deployment pipeline API.
Choose this operation when: the need is to remove a user's access through the Power BI pipeline API on a pipeline the caller has access to.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access from ANY Power BI deployment pipeline in the tenant as a tenant-wide admin action, not scoped to a pipeline this caller already has access to.

Choose PowerBI 48 when: the need is a tenant admin removing access from any Power BI deployment pipeline in the organization, including ones the caller has no direct access to.
Choose this operation when: the need is to remove access from a pipeline the caller already has access to.

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

Lists Fabric role assignments rather than removing Power BI pipeline access.

Choose Fabric 35 when: the need is to see the existing role assignments on a Fabric deployment pipeline.
Choose this operation when: the need is to remove a principal's access from a Power BI deployment pipeline.

### PowerBI 265 — Pipelines_GetPipelineUsers

Lists the pipeline's existing users rather than removing one.

Choose PowerBI 265 when: the need is to see who currently has access to this deployment pipeline.
Choose this operation when: the need is to remove a user, group, or app's access from this deployment pipeline.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users tenant-wide as an admin action rather than removing access.

Choose PowerBI 46 when: the need is a tenant admin listing users on any Power BI deployment pipeline in the organization.
Choose this operation when: the need is to remove access from a pipeline the caller already has access to.

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

Adds a Fabric role assignment rather than removing Power BI pipeline access.

Choose Fabric 36 when: the need is to grant a principal a role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is to remove a principal's access from a Power BI deployment pipeline.

### PowerBI 266 — Pipelines_UpdatePipelineUser

Grants access rather than removing it.

Choose PowerBI 266 when: the need is to grant a user, group, or app access to this deployment pipeline.
Choose this operation when: the need is to remove existing access from this deployment pipeline.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants access as a tenant-wide admin action rather than removing it.

Choose PowerBI 47 when: the need is a tenant admin granting access to any Power BI deployment pipeline in the organization.
Choose this operation when: the need is to remove access from a pipeline the caller already has access to.
