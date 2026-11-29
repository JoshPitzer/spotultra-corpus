---
plane: Fabric
spotultra_id: "470"
operation_id: Items_CreateMLExperiment
capability: ml/ml-experiment/create
method: POST
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 470 — Items_CreateMLExperiment

## Use this when

- You need a new place to track a set of machine learning training runs in a Fabric workspace.
- You're setting up a workspace for a new ML project and need to provision its first (or another) ML Experiment container before any training happens.
- You want to organize experiments by putting a new one into a specific folder within the workspace.
- You want to give the new experiment a description and, optionally, apply a sensitivity label to it at creation time.
- You're scripting or automating environment setup and need to create ML Experiment items programmatically rather than through the portal.
