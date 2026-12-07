---
plane: PowerBI
spotultra_id: "98"
operation_id: Datasets_SetAllDatasetConnections
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 98 — Datasets_SetAllDatasetConnections

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "98"` on the PowerBI plane. The spec record marks this operation `"deprecated": true`.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Updates all connections for the specified dataset from **My workspace**. This API call only supports SQL DirectQuery datasets. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections"]["post"].summary`)
Important: this API call is deprecated and no longer supported. This API call isn't compatible with enhanced dataset metadata. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/set-all-dataset-connections

Instead use: Update Parameters to update connections for SQL, Azure Synapse, OData, and SharePoint data sources; Update Datasources for connections for other data sources.
Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections`.
Request body: `connectionString`, required (a dataset connection string).
Response: `200 OK` with no body.

## Deprecation

Microsoft's REST reference page for this operation, read on 2026-11-14 and again on 2026-12-06 (page updated 2026-09-15), marks it as deprecated and no longer supported, states no retirement date, and names Update Parameters (power-bi/100) and Update Datasources (power-bi/99) as the operations to use instead. Whether the service still accepts the call was not tested. On 2026-12-06 the page was still listed in the Power BI REST API table of contents.

- https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/set-all-dataset-connections
