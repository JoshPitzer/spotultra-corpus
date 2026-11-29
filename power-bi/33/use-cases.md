---
plane: PowerBI
spotultra_id: "33"
operation_id: Dataflows_GetUpstreamDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/upstream-dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

## 1. Diagnosing a broken dataflow refresh

A tenant administrator is troubleshooting a dataflow that is producing stale results and suspects an upstream dependency is failing. This operation lets the admin retrieve the exact upstream dataflows feeding the affected dataflow, without needing workspace membership.

## 2. Impact analysis before decommissioning a dataflow

Before removing or restructuring a dataflow, an administrator needs to know what other dataflows it depends on so the change doesn't silently break the dependency chain. This operation returns those upstream dependencies for the specific dataflow under review.

## 3. Documenting cross-workspace dataflow lineage

As part of a tenant-wide data lineage audit, an administrator needs to record which dataflows in other workspaces feed a given dataflow. Because the response includes each upstream dataflow's ID and its workspace ID, the admin can document lineage that spans workspace boundaries.
