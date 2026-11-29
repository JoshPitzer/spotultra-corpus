---
plane: PowerBI
spotultra_id: "32"
operation_id: Dataflows_GetDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

## 1. Auditing a workspace's dataflow inventory

A tenant administrator needs a complete list of dataflows in a particular workspace ahead of a governance review, without joining or being granted access to that workspace. This operation returns each dataflow's ID, name, and description directly.

## 2. Locating a dataflow's model definition file

An administrator investigating a data quality issue needs to find the model.json file backing a specific workspace's dataflows. Because each dataflow entry includes a `modelUrl`, the admin can locate the definition file without contacting the workspace owner.

## 3. Identifying dataflow ownership across a workspace

As part of a content ownership review, an administrator needs to know who configured each dataflow in a workspace. This operation returns the `configuredBy` field for every dataflow, letting the admin identify the responsible owner for each one.
