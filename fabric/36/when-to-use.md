---
plane: Fabric
spotultra_id: "36"
operation_id: DeploymentPipelines_AddDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/grant
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

## Use this when

- Someone needs to give a colleague admin rights to manage a specific Fabric deployment pipeline.
- Someone is onboarding a new team member and wants to add them as an admin on the deployment pipeline they'll be responsible for.
- Someone wants to grant a service principal or managed identity access so an automated process can run deployments through the pipeline.
- Someone wants to give an entire security group shared admin access to a deployment pipeline rather than adding people one at a time.
- Someone is setting up a new deployment pipeline and needs to assign its first administrators.
- The principal's Microsoft Entra object ID is known. A user named only by email address or sign-in name is granted access through PowerBI 266, or PowerBI 47 as a tenant administrator.
