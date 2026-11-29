---
plane: Fabric
spotultra_id: "570"
operation_id: Items_GetReport
capability: reports/reports/get
method: GET
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 570 — Items_GetReport

## Use this when

- You already know a specific report's workspace ID and report ID, and need to check its current basic properties.
- You want to confirm a report's display name, description, or sensitivity label before taking further action on it.
- You need to verify a report still exists and is reachable with your current read permissions.
- You want a report's applied tags or default identity without pulling its entire underlying definition content.
- You're checking a single report's metadata as part of a larger workflow that already has the report's ID in hand.
