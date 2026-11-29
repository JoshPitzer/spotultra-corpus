---
plane: PowerBI
spotultra_id: "91"
operation_id: Datasets_PostDataset
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 91 — Datasets_PostDataset

## Use this when

- You want to programmatically define a table schema and push rows of data into it, without designing the model in Power BI Desktop first.
- You're prototyping or testing with a lightweight dataset in your own My Workspace before sharing anything with a team.
- You need a dataset that supports the Add Rows API for streaming or batch data ingestion.
- You want to control data retention with `defaultRetentionPolicy` (keep all pushed rows, or roll off older data automatically).
- You're building a personal integration and don't need the dataset to live in a shared team workspace.
