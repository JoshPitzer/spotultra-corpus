---
plane: Fabric
spotultra_id: "121"
operation_id: Items_UpdateAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 121 — Items_UpdateAnomalyDetectorDefinition

## Use this when

- You've reworked which data source or table an anomaly detector watches, and you want to push that new configuration onto the existing detector rather than building a new one.
- You need to change the detection model, algorithm, or its parameters (sensitivity, confidence threshold, and similar settings) for an anomaly detector that's already in use.
- You're promoting an anomaly detector's configuration from a development or test workspace into another environment as part of a CI/CD deployment, and need to overwrite the target item's definition with the source version.
- You want to turn on or off automatic publishing of detected anomaly events for an existing detector by updating its detection settings.
- You maintain anomaly detector definitions as files outside Fabric (for example in source control) and periodically push the current version of those files back onto the corresponding item.
- You want the detector's display name or description refreshed to match its packaged `.platform` metadata at the same time you replace its configuration.
