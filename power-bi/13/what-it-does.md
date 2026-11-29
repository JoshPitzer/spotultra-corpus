---
plane: PowerBI
spotultra_id: "13"
operation_id: Admin_PatchCapacityAsAdmin
capability: capacities/patch-capacity-as-admin/patch-as-admin
method: PATCH
path: /v1.0/myorg/admin/capacities/{capacityId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 13 — Admin_PatchCapacityAsAdmin

## Operation

PATCH `/v1.0/myorg/admin/capacities/{capacityId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation that changes specific information on a Power BI Premium capacity, identified by its `capacityId`. Currently, the only change this call supports is setting the capacity's encryption key — the key used to encrypt the workspaces assigned to that capacity — by supplying the ID of a tenant encryption key already registered for the tenant.

## What it returns or changes

The request body is a `CapacityPatchRequest` containing `tenantKeyId`, the ID of the encryption key to apply to the capacity. This is a write operation: it changes the encryption key associated with the specified capacity, affecting the workspaces assigned to it tenant-wide. A successful call returns 200 OK with no described response body.

## Who can call it and at what scope

This operation acts on a capacity and its assigned workspaces tenant-wide, not on data scoped to the caller alone. The caller must be a Fabric administrator. The required scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour. No other limitations are stated in the spec or in Microsoft's documentation for this operation.
