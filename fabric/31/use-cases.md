---
plane: Fabric
spotultra_id: "31"
operation_id: DeploymentPipelines_UpdateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

## 1. Renaming a pipeline after a project rename

A project was renamed and its deployment pipeline still carries the old name. The pipeline administrator updates the pipeline's `displayName` by ID so it matches the current project name.

## 2. Adding a missing description

A deployment pipeline was created without a description, leaving other team members unsure of its purpose. The administrator updates the pipeline to add a clear description explaining what it's for.

## 3. Aligning naming with a new convention

A team adopts a standard naming convention for deployment pipelines and needs to bring an older pipeline in line with it. The administrator updates the pipeline's display name to match the new convention without touching its stages.
