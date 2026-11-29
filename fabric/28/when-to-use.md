---
plane: Fabric
spotultra_id: "28"
operation_id: DeploymentPipelines_CreateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

## Use this when

- You need to set up a new deployment pipeline for moving content from development through to production.
- You're establishing a release process with named stages (like Development, Test, and Production) for the first time.
- You want to define which stages should be public versus restricted as part of standing up a new pipeline.
- You're organizing content promotion for a new project and need a dedicated pipeline with its own stages.
- You need to give a pipeline a display name and description so others can recognize its purpose.
