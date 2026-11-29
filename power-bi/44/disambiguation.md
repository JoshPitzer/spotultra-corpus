---
plane: PowerBI
spotultra_id: "44"
operation_id: InformationProtection_SetLabelsAsAdmin
capability: information-protection/sensitivity-labels/set
method: POST
path: /v1.0/myorg/admin/informationprotection/setLabels
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 44 — InformationProtection_SetLabelsAsAdmin

## Commonly confused with

### PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

Sibling 43 removes assigned sensitivity labels from Power BI items in bulk (POST), the opposite of assigning them.

Choose power-bi 43 when: the goal is to strip an existing sensitivity label from Power BI items, with no replacement label set.
Choose this operation when: the goal is to apply or replace a sensitivity label on Power BI items.

### Fabric 86 — Labels_BulkRemoveLabels

Sibling 86 removes sensitivity labels in bulk (POST), the opposite action of setting them, and on the Fabric plane rather than Power BI.

Choose fabric 86 when: the goal is to remove a sensitivity label from Fabric items.
Choose this operation when: the goal is to apply a sensitivity label to Power BI items, with the change recorded through the Power BI admin surface (`api.powerbi.com`).

### Fabric 88 — Labels_BulkSetLabels

Sibling 88 performs the same semantic action — assigning sensitivity labels in bulk — but issued against the Fabric plane (`api.fabric.microsoft.com`) over general Fabric items such as lakehouses, warehouses, and notebooks, rather than the Power BI plane.

Choose fabric 88 when: the items to label are addressed through the Fabric admin surface, potentially including non-Power BI Fabric item types.
Choose this operation when: the items to label are addressed through the Power BI admin surface (`api.powerbi.com`), scoped to dashboards, reports, datasets, and dataflows.

This operation takes the delegated user's sign-in name (email address); Fabric 88 takes only the delegated principal's Microsoft Entra object ID.
