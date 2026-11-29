---
plane: PowerBI
spotultra_id: "46"
operation_id: Pipelines_GetPipelineUsersAsAdmin
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

## Commonly confused with

### PowerBI 265 — Pipelines_GetPipelineUsers

Lists users only on pipelines the caller already has access to, not tenant-wide as an admin.

Choose PowerBI 265 when: the need is to see the users on a deployment pipeline the caller already has access to.
Choose this operation when: the need is a tenant admin listing users on any deployment pipeline in the tenant, including ones the admin doesn't personally manage.

### Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

Lists Fabric role assignments on one pipeline the caller manages, not a Power BI tenant-wide admin listing.

Choose Fabric 35 when: the need is to see the role assignments on a Fabric deployment pipeline the caller administers.
Choose this operation when: the need is a tenant admin listing users on any Power BI deployment pipeline in the tenant.

### PowerBI 47 — Pipelines_UpdateUserAsAdmin

Grants access as an admin rather than listing users.

Choose PowerBI 47 when: the need is a tenant admin granting access to a deployment pipeline.
Choose this operation when: the need is a tenant admin listing the existing users on a deployment pipeline.

### PowerBI 266 — Pipelines_UpdatePipelineUser

Grants access on a caller-accessible pipeline rather than listing users tenant-wide.

Choose PowerBI 266 when: the need is to grant a user access to a deployment pipeline the caller already has access to.
Choose this operation when: the need is a tenant admin listing users on any deployment pipeline in the tenant.

### Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

Adds a Fabric role assignment rather than listing Power BI pipeline users.

Choose Fabric 36 when: the need is to grant a principal a role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is a tenant admin listing users on a Power BI deployment pipeline.

### PowerBI 48 — Pipelines_DeleteUserAsAdmin

Removes access as an admin rather than listing users.

Choose PowerBI 48 when: the need is a tenant admin removing access from a deployment pipeline.
Choose this operation when: the need is a tenant admin listing the existing users on a deployment pipeline.

### PowerBI 267 — Pipelines_DeletePipelineUser

Removes access on a caller-accessible pipeline rather than listing users tenant-wide.

Choose PowerBI 267 when: the need is to remove a user's access from a deployment pipeline the caller already has access to.
Choose this operation when: the need is a tenant admin listing users on any deployment pipeline in the tenant.

### Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

Removes a Fabric role assignment rather than listing Power BI pipeline users.

Choose Fabric 37 when: the need is to revoke a principal's role assignment on a Fabric deployment pipeline.
Choose this operation when: the need is a tenant admin listing users on a Power BI deployment pipeline.
