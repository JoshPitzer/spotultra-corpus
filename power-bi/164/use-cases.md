---
plane: PowerBI
spotultra_id: "164"
operation_id: Datasets_GetDatasetInGroup
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 164 — Datasets_GetDatasetInGroup

## 1. Checking a shared dataset's gateway requirement

Before scheduling a refresh on a dataset in a team workspace, an admin retrieves that dataset by ID and workspace to check `isOnPremGatewayRequired` and confirm a gateway is configured.

## 2. Embedded application looking up one customer dataset

A Power BI Embedded application authenticating as a service principal profile retrieves a specific customer's dataset from that customer's workspace to display its refresh status in a custom portal.

## 3. Confirming write access before attempting an update

An automation retrieves a dataset from a named workspace first to see whether it gets the full field set back (indicating Write permission) before attempting to call the update operation on that same dataset.
