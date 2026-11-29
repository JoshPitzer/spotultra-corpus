---
plane: PowerBI
spotultra_id: "43"
operation_id: InformationProtection_RemoveLabelsAsAdmin
capability: information-protection/sensitivity-labels/remove
method: POST
path: /v1.0/myorg/admin/informationprotection/removeLabels
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

## Commonly confused with

### PowerBI 44 — InformationProtection_SetLabelsAsAdmin

Sibling 44 assigns sensitivity labels to Power BI items in bulk (POST), the opposite of removing them.

Choose power-bi 44 when: the goal is to apply or replace a sensitivity label on Power BI items.
Choose this operation when: the goal is to strip an existing sensitivity label from Power BI items, with no replacement label set.

### Fabric 86 — Labels_BulkRemoveLabels

Sibling 86 performs the same semantic action — removing sensitivity labels in bulk — but issued against the Fabric plane (`api.fabric.microsoft.com`) over general Fabric items such as lakehouses, warehouses, and notebooks, rather than the Power BI plane.

Choose fabric 86 when: the items to unlabel are addressed through the Fabric admin surface, potentially including non-Power BI Fabric item types.
Choose this operation when: the items to unlabel are addressed through the Power BI admin surface (`api.powerbi.com`), scoped to dashboards, reports, datasets, and dataflows.

### Fabric 88 — Labels_BulkSetLabels

Sibling 88 assigns sensitivity labels to Fabric items in bulk (POST), the opposite action of removing them, and on the Fabric plane rather than Power BI.

Choose fabric 88 when: the goal is to apply a sensitivity label to Fabric items.
Choose this operation when: the goal is to remove an existing sensitivity label from Power BI items, with no replacement label set.
