---
plane: PowerBI
spotultra_id: "170"
operation_id: Datasets_TakeOverInGroup
capability: semantic-models/dataset-gateways/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 170 — Datasets_TakeOverInGroup

## 1. Recovering ownership after an employee departure

A workspace dataset's gateway credentials were originally set up by an employee who has since left the company, and scheduled refreshes now fail because that account is disabled. An administrator uses this operation to take over ownership of the dataset so a valid account controls its connections going forward.

## 2. Consolidating dataset ownership under a service account

An organization wants a single service principal to own all connection-related settings for a set of datasets in a workspace, instead of ownership being scattered across individual users. This operation lets the service principal take over each dataset's ownership.

## 3. Reassigning ownership before changing a gateway binding

Before rebinding a dataset to a new gateway, an admin who isn't the current owner first calls this operation to become the dataset's owner in that workspace, since ownership determines who controls the gateway connection.
