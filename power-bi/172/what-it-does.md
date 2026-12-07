---
plane: PowerBI
spotultra_id: "172"
operation_id: Datasets_UpdateParametersInGroup
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 172 — Datasets_UpdateParametersInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateParameters` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the values of the mashup (M-query) query parameters defined on a dataset that lives in the workspace identified by `groupId`; Microsoft's reference describes `groupId` only as the workspace ID and does not say whether My workspace can be named here. Rather than editing a data source's connection details directly, this call changes named parameters the dataset's queries reference, which then flow through to whatever queries consume them.

The documentation recommends using this call with enhanced dataset metadata; when the dataset uses it, refreshing the dataset applies the new values, and when it doesn't, the documentation states you should wait about 30 minutes after the call before refreshing. Each parameter update is a simple name/new-value pair; up to 100 parameters can be updated per request.

## What it returns or changes

This is a write operation. It changes the current values of the named parameters on the dataset in the specified group workspace. It does not itself trigger a data refresh — the new values take effect on the next refresh. The request body is `updateDetails`, a list of `{ name, newValue }` pairs. All named parameters must already exist on the dataset; the list cannot be empty or contain duplicate names; parameter names are case-sensitive; and parameter values must match the parameter's expected type. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single dataset within the workspace identified by `groupId`. The caller must be the dataset's owner. The required delegated scope is `Dataset.ReadWrite.All`. Microsoft's reference says a service principal profile can also call it. The reference for PowerBI 100 (`Datasets_UpdateParameters`), the variant that names the dataset by `datasetId` alone, does not mention service principal profiles.

## Limitations

Maximum of 100 parameters per request. Datasets created or modified using the public XMLA endpoint aren't supported. DirectQuery connections are only supported when the dataset uses enhanced dataset metadata. Datasets with Azure Analysis Services live connections aren't supported. Parameters of type `Any` or `Binary` can't be updated. Every parameter named in the request must already exist on the dataset, and a parameter marked `IsRequired` must be given a non-empty value.
