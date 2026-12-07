---
plane: PowerBI
spotultra_id: "100"
operation_id: Datasets_UpdateParameters
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 100 — Datasets_UpdateParameters

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the values of the mashup (M-query) query parameters defined on a dataset (semantic model) named by its ID alone. Microsoft's reference says that dataset may be in **My workspace** or in another workspace where the caller holds the needed permissions. Rather than editing a data source's connection details directly, this call changes named parameters the dataset's queries reference — for example a server name, an environment flag, or a date cutoff — which then flow through to whatever queries consume them.

The documentation recommends using this call with enhanced dataset metadata; when the dataset uses it, refreshing the dataset applies the new values, and when it doesn't, the documentation states you should wait about 30 minutes after the call before refreshing. Each parameter update is a simple name/new-value pair; up to 100 parameters can be updated per request.

## What it returns or changes

This is a write operation. It changes the current values of the named parameters on the dataset. It does not itself trigger a data refresh — the new values take effect on the next refresh. The request body is `updateDetails`, a list of `{ name, newValue }` pairs. All named parameters must already exist on the dataset; the list cannot be empty or contain duplicate names; parameter names are case-sensitive; and parameter values must match the parameter's expected type. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single dataset, named by `datasetId`; Microsoft's reference says it may be in My workspace or in another workspace where the caller holds the needed permissions. The caller must be the dataset's owner. The required delegated scope is `Dataset.ReadWrite.All`.

## Limitations

Maximum of 100 parameters per request. Datasets created or modified using the public XMLA endpoint aren't supported. DirectQuery connections are only supported when the dataset uses enhanced dataset metadata. Datasets with Azure Analysis Services live connections aren't supported. Parameters of type `Any` or `Binary` can't be updated. Every parameter named in the request must already exist on the dataset, and a parameter marked `IsRequired` must be given a non-empty value.
