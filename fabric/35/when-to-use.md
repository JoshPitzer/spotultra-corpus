---
plane: Fabric
spotultra_id: "35"
operation_id: DeploymentPipelines_ListDeploymentPipelineRoleAssignments
capability: user-access/pipeline-access/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

## Use this when

- Someone wants to see who currently has admin rights on a specific Fabric deployment pipeline.
- Someone is about to grant a new role assignment and wants to check the pipeline's existing assignments first, to avoid a duplicate.
- Someone is auditing which users, groups, service principals, or the whole tenant can manage a given deployment pipeline.
- Someone needs the principal ID of an existing role assignment before removing it.
- Someone wants to confirm that a service principal or managed identity was granted access to a deployment pipeline as expected.
- Someone is working through a pipeline with many role assignments and needs to page through the full list.
