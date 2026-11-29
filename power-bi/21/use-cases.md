---
plane: PowerBI
spotultra_id: "21"
operation_id: Dataflows_GetDataflowsAsAdmin
capability: tenant-inventory-audit/admin-dataflows/list
method: GET
path: /v1.0/myorg/admin/dataflows
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 21 — Dataflows_GetDataflowsAsAdmin

## 1. Building a tenant-wide dataflow inventory

A Fabric administrator needs a complete catalog of every dataflow across all workspaces in the tenant for a governance review. This operation returns the full dataflow list tenant-wide in one call, including each dataflow's workspace ID.

## 2. Identifying dataflow ownership across the organization

An administrator wants to know who configured each dataflow in the tenant ahead of an offboarding or reassignment effort. This operation returns each dataflow's `configuredBy` field tenant-wide, so ownership can be reviewed in one pass.

## 3. Locating dataflow definition files for documentation

A team documenting the tenant's dataflow landscape needs each dataflow's `modelUrl` alongside its name and description. This operation returns that information across every workspace without requiring per-workspace access.
