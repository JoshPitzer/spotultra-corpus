---
plane: Fabric
spotultra_id: "35"
operation_id: DeploymentPipelines_ListDeploymentPipelineRoleAssignments
capability: user-access/pipeline-access/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

## Commonly confused with

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

Adds or updates a role assignment on this Fabric deployment pipeline rather than listing the ones that already exist.

Choose Fabric 36 when: the need is to grant a principal an admin role on the deployment pipeline.
Choose this operation when: the need is to see who already holds a role on the deployment pipeline.

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

Removes a role assignment from this Fabric deployment pipeline rather than listing the existing ones.

Choose Fabric 37 when: the need is to revoke a principal's admin role on the deployment pipeline.
Choose this operation when: the need is to see the current role assignments, for example to find the one to remove.

### PowerBI 265 — Pipelines_GetPipelineUsers

The same kind of listing but on the Power BI plane, for a deployment pipeline the caller has access to (not admin-scoped), rather than the Fabric plane's role-assignment listing.

Choose PowerBI 265 when: the need is to list users through the Power BI pipeline API for a pipeline the caller already has access to.
Choose this operation when: the need is to list role assignments through the Fabric deployment pipeline API.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users on ANY Power BI deployment pipeline in the tenant as a tenant-wide admin action, not scoped to one Fabric pipeline the caller manages.

Choose PowerBI 46 when: the need is a tenant admin listing users on any Power BI deployment pipeline in the tenant, including ones the caller has no direct role on.
Choose this operation when: the need is to list role assignments on one specific Fabric deployment pipeline the caller administers.

### PowerBI 266 — Pipelines_UpdatePipelineUser

Grants or updates access on a Power BI deployment pipeline (caller-scoped) rather than listing Fabric role assignments.

Choose PowerBI 266 when: the need is to grant a user access to a Power BI deployment pipeline.
Choose this operation when: the need is to see the existing role assignments on a Fabric deployment pipeline.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants or updates access on any Power BI deployment pipeline in the tenant as an admin action.

Choose PowerBI 47 when: the need is a tenant admin granting access to any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to list, not grant, role assignments on a Fabric deployment pipeline.

### PowerBI 267 — Pipelines_DeletePipelineUser

Removes access on a Power BI deployment pipeline (caller-scoped) rather than listing Fabric role assignments.

Choose PowerBI 267 when: the need is to remove a user's access from a Power BI deployment pipeline.
Choose this operation when: the need is to see the existing role assignments on a Fabric deployment pipeline.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access on any Power BI deployment pipeline in the tenant as an admin action.

Choose PowerBI 48 when: the need is a tenant admin removing access from any Power BI deployment pipeline in the tenant.
Choose this operation when: the need is to list, not remove, role assignments on a Fabric deployment pipeline.
