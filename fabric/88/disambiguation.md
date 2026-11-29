---
plane: Fabric
spotultra_id: "88"
operation_id: Labels_BulkSetLabels
capability: information-protection/sensitivity-labels/set
method: POST
path: /v1/admin/items/bulkSetLabels
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 88 — Labels_BulkSetLabels

## Commonly confused with

### PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

Sibling 43 removes assigned sensitivity labels from Power BI items in bulk (POST), the opposite of setting them, and on the Power BI plane rather than Fabric.

Choose power-bi 43 when: the goal is to remove a sensitivity label from Power BI items.
Choose this operation when: the goal is to apply a sensitivity label to Fabric items, with the change recorded through the Fabric admin surface (`api.fabric.microsoft.com`).

### PowerBI 44 — InformationProtection_SetLabelsAsAdmin

Sibling 44 performs the same semantic action — assigning sensitivity labels in bulk — but issued against the Power BI plane (`api.powerbi.com`), scoped to dashboards, reports, datasets, and dataflows, rather than the general Fabric item catalog.

Choose power-bi 44 when: the items to label are addressed through the Power BI admin surface, limited to dashboards, reports, datasets, and dataflows.
Choose this operation when: the items to label are addressed through the Fabric admin surface, potentially including non-Power BI Fabric item types such as lakehouses, warehouses, or notebooks.

PowerBI 44 takes the delegated user's sign-in name (email address); this operation takes only the delegated principal's Microsoft Entra object ID.

### Fabric 86 — Labels_BulkRemoveLabels

Sibling 86 removes assigned sensitivity labels from Fabric items in bulk (POST), the opposite of setting them.

Choose fabric 86 when: the goal is to strip an existing sensitivity label from Fabric items, with no replacement label set.
Choose this operation when: the goal is to apply or replace a sensitivity label on Fabric items.
