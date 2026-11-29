---
plane: Fabric
spotultra_id: "120"
operation_id: Items_GetAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 120 — Items_GetAnomalyDetectorDefinition

## 1. Checking a detector's configuration into source control

A team manages its Fabric items through a CI/CD pipeline and wants every anomaly detector's configuration tracked in version control alongside the rest of the workspace's items. Before committing, they retrieve the detector's current definition parts so the exact configuration content — not just its name — is captured in the repository.

## 2. Promoting a working detector to another environment

An analyst has an anomaly detector configured and validated in a development workspace and wants to recreate the same detector in a production workspace. They retrieve the detector's definition so its configuration content can be used to set up the equivalent detector elsewhere, ensuring the production version matches what was tested.

## 3. Reviewing a detector's configuration before making changes

Before adjusting an anomaly detector's settings, an owner wants to see exactly what is currently configured, including details not shown by the item's basic properties. They retrieve the detector's definition to inspect its configuration content directly, so they understand the starting point before deciding what to change.
