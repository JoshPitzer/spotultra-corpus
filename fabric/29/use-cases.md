---
plane: Fabric
spotultra_id: "29"
operation_id: DeploymentPipelines_DeleteDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

## 1. Retiring a pipeline after a project ends

A project that used a dedicated deployment pipeline has concluded, and its content no longer needs to move between stages. The pipeline's administrator deletes it by ID to remove the now-unused resource, once any active deployment operation has finished.

## 2. Cleaning up a duplicate pipeline

A team accidentally created two deployment pipelines for the same purpose. The pipeline administrator deletes the duplicate by ID so only the correct one remains.

## 3. Removing a pipeline created in error

Someone created a deployment pipeline with the wrong stage structure and wants to start over rather than fix it. The administrator deletes the mistaken pipeline by ID before creating a replacement.
