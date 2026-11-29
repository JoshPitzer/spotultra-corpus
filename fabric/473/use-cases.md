---
plane: Fabric
spotultra_id: "473"
operation_id: Items_UpdateMLExperiment
capability: ml/ml-experiment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 473 — Items_UpdateMLExperiment

## 1. Renaming an experiment after project scope changes

A team's experiment was named after an early project codename that has since changed. Updating the ML Experiment item's `displayName` brings its label in line with the project's current name without disturbing its tracked training runs.

## 2. Adding context via a description

An experiment was created quickly without a description, and a teammate later needs context on what it's for. Updating the item's `description` field documents its purpose for anyone who encounters it later.

## 3. Correcting a typo in experiment metadata

Someone notices a misspelling in an ML Experiment item's display name after it was created. Updating just the `displayName` field fixes the typo in place, leaving the experiment's ID and training history untouched.
