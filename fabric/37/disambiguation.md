---
plane: Fabric
spotultra_id: "37"
operation_id: DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

## Commonly confused with

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

Lists role assignments on this Fabric deployment pipeline rather than removing one.

Choose Fabric 35 when: the need is to see who currently holds a role on the deployment pipeline.
Choose this operation when: the need is to revoke a principal's role assignment on the deployment pipeline.

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

Adds a role assignment to this Fabric deployment pipeline rather than removing one.

Choose Fabric 36 when: the need is to grant a principal a new role on the deployment pipeline.
Choose this operation when: the need is to revoke a principal's existing role on the deployment pipeline.

### PowerBI 265 — Pipelines_GetPipelineUsers

Lists users on a Power BI pipeline the caller has access to rather than removing a Fabric role assignment.

Choose PowerBI 265 when: the need is to see the existing users on a Power BI deployment pipeline.
Choose this operation when: the need is to remove a role assignment on a Fabric deployment pipeline.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users on any Power BI pipeline tenant-wide as an admin action rather than removing a Fabric role assignment.

Choose PowerBI 46 when: the need is a tenant admin listing users on any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to remove a role assignment on one Fabric deployment pipeline the caller administers.

### PowerBI 266 — Pipelines_UpdatePipelineUser

Grants access on a Power BI pipeline (caller-scoped) rather than removing a Fabric role assignment.

Choose PowerBI 266 when: the need is to grant a user access to a Power BI deployment pipeline.
Choose this operation when: the need is to remove a principal's role assignment on a Fabric deployment pipeline.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants access on any Power BI pipeline tenant-wide as an admin action rather than removing a Fabric role assignment.

Choose PowerBI 47 when: the need is a tenant admin granting access to any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to remove a role assignment on one Fabric deployment pipeline the caller administers.

### PowerBI 267 — Pipelines_DeletePipelineUser

The same kind of removal but on the Power BI plane, for a pipeline the caller has access to (not admin-scoped), rather than the Fabric plane.

Choose PowerBI 267 when: the need is to remove a user's access from a Power BI deployment pipeline through the Power BI pipeline API.
Choose this operation when: the need is to remove a principal's role assignment through the Fabric deployment pipeline API.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access on ANY Power BI deployment pipeline in the tenant as a tenant-wide admin action, not scoped to one Fabric pipeline the caller manages.

Choose PowerBI 48 when: the need is a tenant admin removing access from any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to remove a role assignment on one specific Fabric deployment pipeline the caller administers.
