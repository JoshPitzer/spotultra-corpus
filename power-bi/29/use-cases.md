---
plane: PowerBI
spotultra_id: "29"
operation_id: Groups_GetGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/get
method: GET
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 29 — Groups_GetGroupAsAdmin

## 1. Confirming a workspace's capacity assignment

A tenant administrator has a workspace ID flagged from a previous report and needs to confirm whether that workspace is on a dedicated capacity and what its capacity ID is, before deciding on a capacity reassignment. This operation returns that single workspace's current properties directly.

## 2. Checking a workspace's Log Analytics assignment

An administrator wants to verify whether a specific workspace already has a Log Analytics workspace connected to it. Calling this operation for that workspace's ID returns the `logAnalyticsWorkspace` field, which is only populated when retrieving a single workspace this way.

## 3. Pulling one workspace's full contents for review

An administrator investigating a single known workspace wants its reports, dashboards, and datasets returned together with its core properties in one call. Using this operation with `$expand` returns that workspace's related artifacts inline.
