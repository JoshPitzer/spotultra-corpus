---
plane: Fabric
spotultra_id: "544"
operation_id: Items_GetOrgAppAudience
capability: apps/org-app-audiences/get
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 544 — Items_GetOrgAppAudience

## 1. Checking a specific audience's details before editing it

Someone already has an OrgAppAudience's ID and wants to confirm its current display name and description before changing them. Getting the item by ID returns exactly that current state.

## 2. Confirming a sensitivity label is applied

A compliance-minded workspace member needs to verify that a particular OrgAppAudience carries a sensitivity label. Getting the item by ID surfaces its `sensitivityLabel` field directly.

## 3. Locating an audience's OneLake storage path

A developer working with an OrgAppAudience's underlying data needs its OneLake root path. Getting the item by ID returns its `properties`, which include `oneLakeRootPath`.
