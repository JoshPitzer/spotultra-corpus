---
plane: PowerBI
spotultra_id: "25"
operation_id: Datasets_GetDatasetsAsAdmin
capability: tenant-inventory-audit/admin-datasets/list
method: GET
path: /v1.0/myorg/admin/datasets
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 25 — Datasets_GetDatasetsAsAdmin

## 1. Building a tenant-wide dataset inventory

A Fabric administrator needs a complete catalog of every dataset across all workspaces in the tenant for a governance review. This operation returns the full dataset list tenant-wide in one call, including each dataset's workspace ID.

## 2. Finding datasets that require an on-premises gateway

An administrator planning gateway maintenance needs to know which datasets across the tenant depend on an on-premises data gateway. This operation returns each dataset's `isOnPremGatewayRequired` field tenant-wide, surfacing every affected dataset in one pass.

## 3. Auditing external sharing exposure

A security-focused administrator wants to identify every dataset in the tenant that can be shared with external users in their own tenant. This operation returns each dataset's `isInPlaceSharingEnabled` field across every workspace, without needing per-workspace access.
