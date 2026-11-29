---
plane: PowerBI
spotultra_id: "163"
operation_id: Datasets_DeleteDatasetInGroup
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 163 — Datasets_DeleteDatasetInGroup

## 1. Decommissioning a shared workspace's datasets

Before archiving a team workspace, an admin deletes each dataset it contains, starting with a push dataset that's no longer referenced by any report.

## 2. Removing a customer's dataset in an embedded solution

An ISV's Power BI Embedded application, authenticating as a service principal profile, deletes a dataset from a specific customer's workspace when that customer cancels their subscription.

## 3. Cleaning up a duplicate dataset after a migration

After migrating a team's reports to a new dataset, an operator deletes the old duplicate dataset from the shared workspace to avoid confusion about which one is current.
