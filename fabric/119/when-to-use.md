---
plane: Fabric
spotultra_id: "119"
operation_id: Items_UpdateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 119 — Items_UpdateAnomalyDetector

## Use this when

- You want to rename an anomaly detector so its name in the workspace matches what it's actually monitoring.
- You want to add or update the description on an anomaly detector so teammates understand its purpose without opening it.
- A naming convention changed and you need to bring an existing anomaly detector's display name in line with it.
- An anomaly detector was created with a placeholder or default name and you're ready to give it a proper, descriptive one.
- You need to fix a typo in an anomaly detector's name or description.
- You want to refresh an anomaly detector's description to reflect a change in scope or ownership, without touching anything else about it.
- You're cleaning up a workspace and want its anomaly detectors to have clear, consistent, self-explanatory names and descriptions.
