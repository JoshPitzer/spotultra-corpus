---
plane: Fabric
spotultra_id: "822"
operation_id: Upgrade_UpgradeDataflows
capability: dataflows/dataflows/upgrade-gen1
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/gen1Upgrade
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 822 — Upgrade_UpgradeDataflows

## Commonly confused with

### Fabric 773 — Upgrade_ListReadiness

fabric/773 only assesses readiness and changes nothing; this operation performs the upgrade.

Choose Fabric 773 when: you want to check readiness or blockers first.

### Fabric 215 — Items_CreateDataflow

fabric/215 creates a new dataflow item; this operation converts existing Gen1 dataflows in place.

Choose Fabric 215 when: you want a brand-new dataflow rather than an upgrade.

### Fabric 218 — Items_UpdateDataflow

fabric/218 updates a dataflow item's properties such as name and description; it does not change its generation.

Choose Fabric 218 when: you only need to rename or redescribe a dataflow.
