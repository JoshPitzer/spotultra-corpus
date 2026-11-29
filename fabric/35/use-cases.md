---
plane: Fabric
spotultra_id: "35"
operation_id: DeploymentPipelines_ListDeploymentPipelineRoleAssignments
capability: user-access/pipeline-access/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

## 1. Confirming who can manage a deployment pipeline before making a change

Someone is about to hand off ownership of a Fabric deployment pipeline and wants to see exactly who currently holds admin rights on it before adding or removing anyone. Listing the pipeline's role assignments shows every current principal and its role, giving a clear starting point for the change.

## 2. Finding a principal to remove before revoking access

An administrator knows a former team member should no longer be able to manage a deployment pipeline but needs that person's principal ID to remove the assignment. Listing the role assignments surfaces the matching principal so the removal can target the right ID.

## 3. Auditing pipeline admins across users and service principals

A governance reviewer wants to confirm which users, groups, and service principals hold admin rights across the deployment pipelines they oversee, including checking that automation identities were granted access correctly. Listing each pipeline's role assignments, paging through with the continuation token where needed, produces that picture.
