---
plane: PowerBI
spotultra_id: "162"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroup
capability: semantic-models/semantic-model/dataset-dataflow-links
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

## Use this when

- You need to know which upstream dataflows the datasets in a specific workspace depend on, not the datasets' own properties.
- You're tracing data lineage in a workspace before changing or removing a dataflow, to see which datasets would be affected.
- You're building an impact-analysis or dependency map across a workspace's datasets and dataflows.
- You want the dataset-to-dataflow relationships for an entire workspace in one call, rather than checking each dataset individually.
- You're calling on behalf of a service principal profile in a Power BI Embedded multi-tenancy setup and need lineage information for a customer's workspace.
