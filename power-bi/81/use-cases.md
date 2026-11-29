---
plane: PowerBI
spotultra_id: "81"
operation_id: Capacities_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 81 — Capacities_GetRefreshableForCapacity

## 1. Following up on one flagged dataset in your capacity

A monitoring alert names a specific dataset's refreshable id inside a capacity you have access to. This operation, called with the capacity id and refreshable id, returns that one dataset's refresh history without listing the whole capacity.

## 2. Confirming a refresh schedule for one dataset

You need to verify whether a specific dataset in your capacity has a refresh schedule configured, and what days and times it runs. This operation returns that schedule directly for the one dataset identified.

## 3. Checking the outcome of a specific dataset's last refresh

A dataset owner asks whether their dataset's most recent refresh succeeded. Supplying the capacity id and refreshable id to this operation returns that refresh's status, timing, and any failure detail.
