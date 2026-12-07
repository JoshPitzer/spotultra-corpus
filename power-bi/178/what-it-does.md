---
plane: PowerBI
spotultra_id: "178"
operation_id: Datasets_GetParametersInGroup
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 178 — Datasets_GetParametersInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the mashup (M-query) parameters defined on a dataset that lives in the workspace identified by `groupId`; Microsoft's reference describes `groupId` only as the workspace ID and does not say whether My workspace can be named here. It reports every named parameter the dataset's queries reference, its data type, whether it's required, and its current value.

This is the read counterpart used to discover exactly what parameters a workspace-owned dataset exposes and what values they currently hold, before deciding whether and how to change them.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`MashupParameters`) of `MashupParameter` entries. Each entry reports the parameter's `name`, `type`, `isRequired` flag, `currentValue`, and an optional `suggestedValues` array of values the dataset author suggested for that parameter.

## Who can call it and at what scope

The results are scoped to a single dataset within the workspace identified by `groupId`. The required delegated scope is `Dataset.Read.All` or `Dataset.ReadWrite.All`. Microsoft's reference says a service principal profile can also call it. The reference for PowerBI 105 (`Datasets_GetParameters`), the variant that names the dataset by `datasetId` alone, does not mention service principal profiles.

## Limitations

Datasets with SQL, Oracle, Teradata, or SAP HANA DirectQuery connections aren't supported. Datasets created or modified using the public XMLA endpoint aren't supported.
