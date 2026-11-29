---
plane: Fabric
spotultra_id: "86"
operation_id: Labels_BulkRemoveLabels
capability: information-protection/sensitivity-labels/remove
method: POST
path: /v1/admin/items/bulkRemoveLabels
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 86 — Labels_BulkRemoveLabels

## Commonly confused with

### PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

Sibling 43 performs the same semantic action — removing sensitivity labels in bulk — but issued against the Power BI plane (`api.powerbi.com`), scoped to dashboards, reports, datasets, and dataflows, rather than the general Fabric item catalog.

Choose power-bi 43 when: the items to unlabel are addressed through the Power BI admin surface, limited to dashboards, reports, datasets, and dataflows.
Choose this operation when: the items to unlabel are addressed through the Fabric admin surface, potentially including non-Power BI Fabric item types such as lakehouses, warehouses, or notebooks.

### PowerBI 44 — InformationProtection_SetLabelsAsAdmin

Sibling 44 assigns sensitivity labels to Power BI items in bulk (POST), the opposite of removing them, and on the Power BI plane rather than Fabric.

Choose power-bi 44 when: the goal is to apply a sensitivity label to Power BI items.
Choose this operation when: the goal is to remove an existing sensitivity label from Fabric items, with no replacement label set.

### Fabric 88 — Labels_BulkSetLabels

Sibling 88 assigns sensitivity labels to Fabric items in bulk (POST), the opposite of removing them.

Choose fabric 88 when: the goal is to apply or replace a sensitivity label on Fabric items.
Choose this operation when: the goal is to strip an existing sensitivity label from Fabric items, with no replacement label set.
