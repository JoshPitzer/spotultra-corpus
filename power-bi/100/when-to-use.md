---
plane: PowerBI
spotultra_id: "100"
operation_id: Datasets_UpdateParameters
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 100 — Datasets_UpdateParameters

## Use this when

- You own a dataset, in My workspace or another workspace, whose queries reference a named parameter — such as a server name, database name, or date cutoff — and you need to change that parameter's value.
- You're promoting a personal dataset from a test environment to production by flipping an environment parameter rather than editing a raw connection string.
- You need to update several named parameters on a dataset in one call, up to 100 at a time.
- Your dataset connects through data source types not supported by data-source-connection updates (such as SQL, Azure Synapse, OData, or SharePoint sources modeled as parameters) and the connection is controlled entirely through parameters.
- You've enabled enhanced dataset metadata and want to change a parameter's value, then refresh the dataset so the new value takes effect.
