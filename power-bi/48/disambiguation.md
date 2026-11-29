---
plane: PowerBI
spotultra_id: "48"
operation_id: Pipelines_DeleteUserAsAdmin
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 48 — Pipelines_DeleteUserAsAdmin

## Commonly confused with

### PowerBI 267 — Pipelines_DeletePipelineUser

Removes access only on pipelines the caller already has access to, not tenant-wide as an admin.

Choose PowerBI 267 when: the need is to remove access from a deployment pipeline the caller already has access to.
Choose this operation when: the need is a tenant admin removing access from any deployment pipeline in the tenant, including ones the admin doesn't personally manage.

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

Removes a Fabric role assignment on one pipeline the caller manages, not a Power BI tenant-wide admin removal.

Choose Fabric 37 when: the need is to revoke a principal's role assignment on a Fabric deployment pipeline the caller administers.
Choose this operation when: the need is a tenant admin removing access from any Power BI deployment pipeline in the tenant.

### PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

Lists users tenant-wide as an admin rather than removing access.

Choose PowerBI 46 when: the need is a tenant admin listing the existing users on a deployment pipeline.
Choose this operation when: the need is a tenant admin removing access from a deployment pipeline.

### PowerBI 265 — Pipelines_GetPipelineUsers

Lists users on a caller-accessible pipeline rather than removing access tenant-wide.

Choose PowerBI 265 when: the need is to see who has access to a deployment pipeline the caller has access to.
Choose this operation when: the need is a tenant admin removing access from any deployment pipeline in the tenant.

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

Lists Fabric role assignments rather than removing Power BI access.

Choose Fabric 35 when: the need is to see the role assignments on a Fabric deployment pipeline.
Choose this operation when: the need is a tenant admin removing access from a Power BI deployment pipeline.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants access tenant-wide as an admin rather than removing it.

Choose PowerBI 47 when: the need is a tenant admin granting access to a deployment pipeline.
Choose this operation when: the need is a tenant admin removing access from a deployment pipeline.

### PowerBI 266 — Pipelines_UpdatePipelineUser

Grants access on a caller-accessible pipeline rather than removing it tenant-wide.

Choose PowerBI 266 when: the need is to grant access to a deployment pipeline the caller already has access to.
Choose this operation when: the need is a tenant admin removing access from any deployment pipeline in the tenant.

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

Adds a Fabric role assignment rather than removing Power BI access.

Choose Fabric 36 when: the need is to grant a principal a role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is a tenant admin removing access from a Power BI deployment pipeline.
