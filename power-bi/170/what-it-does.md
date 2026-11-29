---
plane: PowerBI
spotultra_id: "170"
operation_id: Datasets_TakeOverInGroup
capability: semantic-models/dataset-gateways/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 170 — Datasets_TakeOverInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation transfers ownership of a dataset in a specific named group workspace, identified by `groupId`, to whichever user or service principal is currently authorized and makes the call. Dataset ownership in Power BI governs, among other things, who is treated as the owner of the dataset's gateway and data source connections; taking over a dataset makes the caller that owner going forward, without changing the dataset's actual gateway binding or connection details.

This operation exists only for datasets in a group workspace: the spec file that defines it contains no non-group-scoped `TakeOver` operation, and Microsoft's REST reference likewise covers only this group-scoped form, with no page for a plain take-over operation.

## What it returns or changes

This is a write operation. It changes the recorded owner of the dataset (within the specified group workspace) to the calling identity. No request body is documented. The response is `200 OK`.

## Who can call it and at what scope

The effect is scoped to a single dataset within the specified group workspace (`groupId`). There is no My-workspace-scoped equivalent of this operation. The required delegated scope is `Dataset.ReadWrite.All`. This call can be made by a service principal profile.

## Limitations

None stated.
