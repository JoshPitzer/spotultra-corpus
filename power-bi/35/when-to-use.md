---
plane: PowerBI
spotultra_id: "35"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataset-dataflow-links
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

## Use this when

- As a tenant administrator, you need to see which datasets in a workspace depend on which dataflows, without being a member of that workspace.
- You are mapping data lineage across an entire workspace and need every dataset-to-dataflow relationship in one call rather than checking datasets one at a time.
- You are assessing the impact of changing or removing a dataflow and need to find every dataset in the workspace that links to it.
- You need a workspace-wide inventory of dataset-to-dataflow dependencies as part of a tenant governance or migration exercise.
