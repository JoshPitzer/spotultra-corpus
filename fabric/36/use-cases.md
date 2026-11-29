---
plane: Fabric
spotultra_id: "36"
operation_id: DeploymentPipelines_AddDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/grant
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

## 1. Onboarding a new team member onto a deployment pipeline

A team lead has a new engineer joining who needs to manage releases through an existing Fabric deployment pipeline. Adding a role assignment for that user's principal grants them admin rights on the pipeline immediately, without waiting on a broader access review.

## 2. Letting an automated process run deployments

A platform team wants a service principal to run scheduled deployments through a pipeline without a human in the loop. Adding a role assignment for that service principal's ID grants it the admin rights the deployment operations require.

## 3. Granting a whole team access at once

An administrator wants every member of a particular security group to be able to manage a shared deployment pipeline, rather than adding each person individually. Adding a role assignment for the group's principal ID grants admin access to everyone in that group in a single action.
