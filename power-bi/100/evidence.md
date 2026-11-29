---
plane: PowerBI
spotultra_id: "100"
operation_id: Datasets_UpdateParameters
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 100 — Datasets_UpdateParameters

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "100"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-datasources.json` (spec record)

Updates the parameters values for the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters"]["post"].summary`)
Permissions: the user must be the dataset owner. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-parameters

Recommends using enhanced dataset metadata with this API call.
Important: if using enhanced dataset metadata, refresh the dataset to apply the new parameter values; if not using enhanced dataset metadata, wait 30 minutes for the update to complete before refreshing.
Limitations: datasets created or modified using the public XMLA endpoint aren't supported; DirectQuery connections are only supported with enhanced dataset metadata; datasets with Azure Analysis Services live connections aren't supported; maximum of 100 parameters per request; all specified parameters must exist in the dataset; parameter values should be of the expected type; the parameter list can't be empty or include duplicate parameters; parameter names are case-sensitive; parameter `IsRequired` must have a non-empty value; the parameter types `Any` and `Binary` can't be updated.
Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters`.
Request body: `updateDetails`, required, a list of `UpdateMashupParameterDetails`, each with `name` (the parameter name) and `newValue` (the new value for the parameter).
Response: `200 OK` with no body.
