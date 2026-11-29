---
plane: PowerBI
spotultra_id: "44"
operation_id: InformationProtection_SetLabelsAsAdmin
capability: information-protection/sensitivity-labels/set
method: POST
path: /v1.0/myorg/admin/informationprotection/setLabels
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 44 — InformationProtection_SetLabelsAsAdmin

## Use this when

- You need to apply the same sensitivity label to a batch of Power BI reports, dashboards, datasets, or dataflows in one request.
- Newly published Power BI content needs a confidentiality label applied across many items at once, as an admin action.
- A reclassification project requires setting an updated sensitivity label on a large set of Power BI items.
- You want to set a label on Power BI items on behalf of another user in the organization, with that user recorded as the label issuer.
- You want to record whether a label assignment was applied automatically or set manually, and need that distinction captured for the items being labeled.
- You already have a list of Power BI item IDs and a label ID, and want to confirm, per item, whether the label was applied successfully.
- The person names the delegated user by email address or sign-in name. Fabric 88 makes the same assignment but takes only the delegated principal's Microsoft Entra object ID.
