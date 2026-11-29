---
plane: Fabric
spotultra_id: "37"
operation_id: DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

## Use this when

- Someone who left the team should no longer be able to manage a specific Fabric deployment pipeline.
- Someone wants to revoke a service principal's or managed identity's access after an automated process is retired.
- Someone made a role assignment to the wrong principal and needs to undo it.
- Someone is offboarding a security group's shared access to a deployment pipeline.
- Someone is tightening access to a deployment pipeline by removing a principal that no longer needs to be an admin.
