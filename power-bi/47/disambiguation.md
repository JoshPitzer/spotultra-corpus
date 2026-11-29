---
plane: PowerBI
spotultra_id: "47"
operation_id: Pipelines_UpdateUserAsAdmin
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 47 — Pipelines_UpdateUserAsAdmin

## Commonly confused with

### PowerBI 266 — Pipelines_UpdatePipelineUser

Grants access only on pipelines the caller already has access to, not tenant-wide as an admin.

Choose PowerBI 266 when: the need is to grant access to a deployment pipeline the caller already has access to.
Choose this operation when: the need is a tenant admin granting access to any deployment pipeline in the tenant, including ones the admin doesn't personally manage.

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

Adds a Fabric role assignment on one pipeline the caller manages, not a Power BI tenant-wide admin grant.

Choose Fabric 36 when: the need is to grant a principal a role assignment on a Fabric deployment pipeline the caller administers.
Choose this operation when: the need is a tenant admin granting access to any Power BI deployment pipeline in the tenant.

This operation takes a user's sign-in name (email address); Fabric 36 takes only the principal's Microsoft Entra object ID. Neither takes a group or a service principal by name: those need their object ID on both planes.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users tenant-wide as an admin rather than granting access.

Choose PowerBI 46 when: the need is a tenant admin listing the existing users on a deployment pipeline.
Choose this operation when: the need is a tenant admin granting access to a deployment pipeline.

### PowerBI 265 — Pipelines_GetPipelineUsers

Lists users on a caller-accessible pipeline rather than granting access tenant-wide.

Choose PowerBI 265 when: the need is to see who already has access to a deployment pipeline the caller has access to.
Choose this operation when: the need is a tenant admin granting access to any deployment pipeline in the tenant.

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

Lists Fabric role assignments rather than granting Power BI access.

Choose Fabric 35 when: the need is to see the role assignments on a Fabric deployment pipeline.
Choose this operation when: the need is a tenant admin granting access to a Power BI deployment pipeline.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access tenant-wide as an admin rather than granting it.

Choose PowerBI 48 when: the need is a tenant admin removing access from a deployment pipeline.
Choose this operation when: the need is a tenant admin granting access to a deployment pipeline.

### PowerBI 267 — Pipelines_DeletePipelineUser

Removes access on a caller-accessible pipeline rather than granting it tenant-wide.

Choose PowerBI 267 when: the need is to remove a user's access from a deployment pipeline the caller already has access to.
Choose this operation when: the need is a tenant admin granting access to any deployment pipeline in the tenant.

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

Removes a Fabric role assignment rather than granting Power BI access.

Choose Fabric 37 when: the need is to revoke a principal's role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is a tenant admin granting access to a Power BI deployment pipeline.
