---
plane: PowerBI
spotultra_id: "43"
operation_id: InformationProtection_RemoveLabelsAsAdmin
capability: information-protection/sensitivity-labels/remove
method: POST
path: /v1.0/myorg/admin/informationprotection/removeLabels
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

## Use this when

- You need to strip sensitivity labels off a batch of Power BI reports, dashboards, datasets, or dataflows by their item IDs, all in one request.
- A sensitivity label was applied to Power BI content in error and it needs to be cleared across many items at once.
- A tenant-wide reclassification project requires clearing out-of-date labels from a large set of Power BI items before reapplying new ones.
- You already have a list of Power BI item IDs (dashboards, reports, datasets, dataflows) and want to remove whatever sensitivity label each currently carries, without setting a replacement.
- You want to confirm, per item, whether a label removal succeeded, failed, or was blocked by insufficient usage rights.
- A Power BI item's sensitivity label is stuck or was set by an automated process and now needs to be cleared as an admin action.
