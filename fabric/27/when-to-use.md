---
plane: Fabric
spotultra_id: "27"
operation_id: DeploymentPipelines_ListDeploymentPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

## Use this when

- You want to see every deployment pipeline you have access to in Fabric.
- You need to find a deployment pipeline's ID before you can look up or change its details.
- You're auditing which deployment pipelines exist for content you can reach in Fabric.
- You want a quick inventory of your deployment pipelines and their descriptions without opening each one.
- You're building a picker or dropdown of available deployment pipelines for a person to choose from.
- You need to page through a large set of deployment pipelines using a continuation token.
