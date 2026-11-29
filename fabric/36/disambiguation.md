---
plane: Fabric
spotultra_id: "36"
operation_id: DeploymentPipelines_AddDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/grant
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

## Commonly confused with

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

Lists the role assignments that already exist on this Fabric deployment pipeline rather than adding one.

Choose Fabric 35 when: the need is to see who already holds a role on the deployment pipeline.
Choose this operation when: the need is to grant a principal a new role on the deployment pipeline.

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

Removes a role assignment from this Fabric deployment pipeline rather than adding one.

Choose Fabric 37 when: the need is to revoke a principal's admin role on the deployment pipeline.
Choose this operation when: the need is to grant a principal a role on the deployment pipeline.

### PowerBI 265 — Pipelines_GetPipelineUsers

Lists users on a Power BI deployment pipeline the caller has access to rather than adding a Fabric role assignment.

Choose PowerBI 265 when: the need is to see the existing users on a Power BI deployment pipeline.
Choose this operation when: the need is to add a role assignment on a Fabric deployment pipeline.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users on any Power BI deployment pipeline tenant-wide as an admin action rather than adding a Fabric role assignment.

Choose PowerBI 46 when: the need is a tenant admin listing users on any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to grant a role assignment on one Fabric deployment pipeline the caller administers.

### PowerBI 266 — Pipelines_UpdatePipelineUser

The same kind of grant but on the Power BI plane, for a pipeline the caller has access to (not admin-scoped), rather than the Fabric plane.

Choose PowerBI 266 when: the need is to grant a user access to a Power BI deployment pipeline through the Power BI pipeline API.
Choose this operation when: the need is to grant a principal a role assignment through the Fabric deployment pipeline API.

PowerBI 266 takes a user's sign-in name (email address); this operation takes only the principal's Microsoft Entra object ID. A group or service principal needs its object ID on both planes.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants access on ANY Power BI deployment pipeline in the tenant as a tenant-wide admin action, not scoped to one Fabric pipeline the caller manages.

Choose PowerBI 47 when: the need is a tenant admin granting access to any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to grant a role assignment on one specific Fabric deployment pipeline the caller administers.

PowerBI 47 takes a user's sign-in name (email address); this operation takes only the principal's Microsoft Entra object ID.

### PowerBI 267 — Pipelines_DeletePipelineUser

Removes access on a Power BI pipeline (caller-scoped) rather than adding a Fabric role assignment.

Choose PowerBI 267 when: the need is to remove a user's access from a Power BI deployment pipeline.
Choose this operation when: the need is to add a role assignment on a Fabric deployment pipeline.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access on any Power BI pipeline tenant-wide as an admin action rather than adding a Fabric role assignment.

Choose PowerBI 48 when: the need is a tenant admin removing access from any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to add a role assignment on one Fabric deployment pipeline the caller administers.
