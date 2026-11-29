---
plane: PowerBI
spotultra_id: "160"
operation_id: Datasets_GetDatasetsInGroup
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 160 — Datasets_GetDatasetsInGroup

## 1. Auditing a team workspace's datasets

A workspace admin wants a full picture of every dataset shared in a specific team workspace, including who configured each one and whether it needs an on-premises gateway, ahead of a licensing review.

## 2. Embedded multi-tenancy dataset discovery

An ISV's Power BI Embedded application, authenticating as a service principal profile representing one of its end customers, lists the datasets available in that customer's dedicated workspace so the app can populate a dataset picker.

## 3. Finding a dataset ID before updating it in a shared workspace

An automation knows a dataset's name but not its ID within a specific team workspace. It lists the datasets in that workspace, matches on `name`, and uses the returned `id` to call the update or delete operation for that dataset next.
