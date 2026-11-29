---
plane: PowerBI
spotultra_id: "163"
operation_id: Datasets_DeleteDatasetInGroup
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 163 — Datasets_DeleteDatasetInGroup

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Removes one specific dataset from a named Power BI workspace (a "group", identified by `groupId`), using Power BI's classic REST API. As with the My-Workspace variant, no soft-delete/hard-delete distinction is documented — the call simply deletes the named dataset from the workspace.

## What it returns or changes

Removes the dataset from the named workspace, changing tenant state by deleting it. The response is 200 OK with no documented response body.

## Who can call it and at what scope

Scoped to a single dataset in the specific named workspace given by `groupId`, not My Workspace. The required scope is `Dataset.ReadWrite.All`. This call can also be made by a service principal profile, relevant for Power BI Embedded multi-tenancy solutions.

## Limitations

None stated.
