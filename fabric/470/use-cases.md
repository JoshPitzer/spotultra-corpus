---
plane: Fabric
spotultra_id: "470"
operation_id: Items_CreateMLExperiment
capability: ml/ml-experiment/create
method: POST
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 470 — Items_CreateMLExperiment

## 1. Kicking off a new machine learning project

A data scientist starting a new modeling effort needs a dedicated place in the workspace to log training runs, parameters, and metrics as they iterate. Creating an ML Experiment item with a descriptive display name gives them that tracking container before the first training run is logged.

## 2. Organizing experiments by folder during workspace setup

A team lead structuring a workspace wants new experiments to land in a specific project folder rather than the workspace root, so related items stay grouped together. Passing `folderId` when creating the ML Experiment places it exactly where it belongs.

## 3. Automating experiment provisioning in a CI/CD or MLOps pipeline

An MLOps pipeline that spins up a fresh environment for each new model candidate needs to provision a new ML Experiment item programmatically, without going through the Fabric portal. Calling this operation as part of the pipeline creates the experiment container the pipeline then logs runs into.
