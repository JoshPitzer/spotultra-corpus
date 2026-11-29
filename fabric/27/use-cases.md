---
plane: Fabric
spotultra_id: "27"
operation_id: DeploymentPipelines_ListDeploymentPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

## 1. Finding a deployment pipeline's ID

A content owner remembers the name of a deployment pipeline they set up but not its ID, and they need the ID to look up or change its details. Listing the deployment pipelines they can access surfaces the display name alongside the ID, letting them pick out the right one.

## 2. Taking inventory before a review

Before a periodic review of how content moves from development to production, a workspace administrator wants to see every deployment pipeline they have access to, along with its description. This operation returns that full accessible set in one call.

## 3. Populating a pipeline picker

A tool that lets a person choose which deployment pipeline to work with needs a list of the pipelines available to the signed-in user. This operation supplies that list, including a continuation token so the tool can page through a large number of pipelines if needed.
