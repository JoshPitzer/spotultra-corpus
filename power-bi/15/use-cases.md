---
plane: PowerBI
spotultra_id: "15"
operation_id: Admin_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 15 — Admin_GetRefreshableForCapacity

## 1. Following up on one flagged dataset as a Fabric administrator

A monitoring alert names a specific dataset's refreshable id inside a specific capacity. As a Fabric administrator, you call this operation with those two ids to pull that one dataset's refresh history without listing the whole capacity.

## 2. Confirming a refresh schedule for one dataset

You need to verify whether one particular dataset has a refresh schedule configured, and what days and times it runs. This operation returns that schedule directly when you supply the capacity id and refreshable id.

## 3. Checking a dataset in a capacity you don't personally belong to

You hold Fabric-administrator rights but aren't a member of the capacity that owns the dataset in question. This operation lets you retrieve that one refreshable's details under administrator scope rather than requiring standard capacity membership.
