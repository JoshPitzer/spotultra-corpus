---
plane: Fabric
spotultra_id: "773"
operation_id: Upgrade_ListReadiness
capability: dataflows/dataflows/list-gen1-upgrade-readiness
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/gen1UpgradeReadinessResults
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 773 — Upgrade_ListReadiness

## Commonly confused with

### Fabric 822 — Upgrade_UpgradeDataflows

fabric/822 actually upgrades a batch of Gen1 dataflows; this operation only assesses them and changes nothing.

Choose Fabric 822 when: you are ready to run the upgrade.

### Fabric 214 — Items_ListDataflows

fabric/214 lists the Fabric dataflow items in a workspace; it does not assess Gen1 upgrade readiness.

Choose Fabric 214 when: you only need the list of dataflow items.

### PowerBI 149 — Dataflows_GetDataflows

PowerBI 149 lists the dataflows of a workspace through the Power BI API with their metadata; it gives no upgrade verdict.

Choose PowerBI 149 when: you need Power BI dataflow metadata rather than an upgrade assessment.
