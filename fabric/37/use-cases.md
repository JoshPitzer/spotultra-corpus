---
plane: Fabric
spotultra_id: "37"
operation_id: DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

## 1. Offboarding a departing team member from a pipeline

An employee who managed a Fabric deployment pipeline is leaving the team, and their admin access needs to be revoked. Removing their role assignment by principal ID takes away their ability to manage that pipeline immediately.

## 2. Retiring an automated deployment process

A service principal that used to run scheduled deployments is being decommissioned, and its lingering admin rights on the pipeline are a leftover risk. Removing its role assignment cleanly revokes that access.

## 3. Correcting a role assignment made to the wrong principal

An administrator accidentally granted admin rights on a deployment pipeline to the wrong security group. Removing that group's role assignment undoes the mistake without disturbing any other principal's access on the pipeline.
