---
plane: Fabric
spotultra_id: "121"
operation_id: Items_UpdateAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 121 — Items_UpdateAnomalyDetectorDefinition

## 1. Repointing an anomaly detector at a new data source

A team originally set up an anomaly detector to watch a KQL database table that has since been replaced by a newer table with the same shape. Rather than deleting and recreating the detector, they build an updated `Configurations.json` pointing at the new table and columns and submit it through this operation, so the existing detector keeps its identity and history while monitoring the correct data going forward.

## 2. Tuning detection sensitivity after a noisy rollout

After a detector starts flagging too many false positives in production, an engineer adjusts the model's sensitivity and confidence parameters and turns off auto-publish until the tuning is verified. They submit the revised configuration through this operation so the running detector picks up the new settings without changing its name, its workspace location, or any other item property.

## 3. Promoting a detector definition through a deployment pipeline

A release process keeps anomaly detector configurations as versioned files and, on each deployment, pushes the current file contents onto the corresponding item in the target workspace using this operation, optionally including a `.platform` file with `updateMetadata` set so the item's display name and description stay in sync with the packaged definition as part of the same deployment step.
