---
plane: Fabric
spotultra_id: "28"
operation_id: DeploymentPipelines_CreateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

## 1. Standing up a release process for a new project

A team starting a new project wants content to move through development, test, and production before it reaches end users. They create a deployment pipeline with three named stages, marking the production stage public so it can be shared more broadly.

## 2. Formalizing an ad hoc promotion habit

A team has been manually copying content between workspaces without a structured pipeline. They create a deployment pipeline with a display name and description describing its purpose, giving their promotion process a named home in Fabric.

## 3. Provisioning a pipeline via automation

An engineering team wants their provisioning scripts to create a deployment pipeline automatically for each new project, using a service principal that a Fabric administrator has already granted the needed permission. The automation issues this call with the desired stages to bring the pipeline into existence without manual setup.
