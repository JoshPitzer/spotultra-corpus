---
plane: PowerBI
spotultra_id: "93"
operation_id: Datasets_GetDataset
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 93 — Datasets_GetDataset

## 1. Checking gateway requirements before a refresh

Before triggering a data refresh on a dataset in My Workspace, an automation retrieves that dataset's properties to check `isOnPremGatewayRequired` and confirm a gateway is configured before proceeding.

## 2. Confirming ownership of a personal dataset

A script needs to confirm who configured a specific dataset in My Workspace before deciding whether the current user is authorized to modify it, so it retrieves the dataset and inspects `configuredBy`.

## 3. Verifying a push dataset is ready to receive rows

After creating a push dataset in My Workspace, an application retrieves it by ID to confirm `addRowsAPIEnabled` is true before it starts streaming rows into it.
