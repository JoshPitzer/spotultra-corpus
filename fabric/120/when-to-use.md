---
plane: Fabric
spotultra_id: "120"
operation_id: Items_GetAnomalyDetectorDefinition
capability: anomaly-detectors/anomaly-detector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 120 — Items_GetAnomalyDetectorDefinition

## Use this when

- You want to export the full configuration content of one anomaly detector so it can be checked into source control.
- You're setting up a CI/CD pipeline and need to pull an anomaly detector's underlying definition to promote it between environments.
- You want to back up the exact configuration of an anomaly detector before making changes to it.
- You need to inspect the raw contents (such as its configuration file) that make up an anomaly detector, not just its name or description.
- You're comparing an anomaly detector's current definition against a previously saved version to see what changed.
- You want to copy an anomaly detector's configuration so it can be recreated in another workspace.
- You're troubleshooting an anomaly detector and need to see its underlying definition content to understand how it's configured.
