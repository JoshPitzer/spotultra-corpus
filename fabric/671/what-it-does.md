---
plane: Fabric
spotultra_id: "671"
operation_id: RestorePoints_GetRestorePoint
capability: warehouse/restore-points/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 671 — RestorePoints_GetRestorePoint

## Operation

GET `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full properties of one specific restore point belonging to a Fabric warehouse, identified by its restore point ID. It is a read-only lookup: it returns what is currently recorded about that restore point without changing anything about the warehouse or the restore point itself.

The restore point identified may have been created either by a person (user-defined) or automatically by the system (system-created); this operation reads either kind the same way, as long as the caller supplies the correct restore point ID.

## What it returns or changes

The response is the restore point's properties: its id, display name, description, creation mode (UserDefined or SystemCreated), and creation details. The creation details include the UTC timestamp of when the restore point was created and the identity of the principal that initiated it (a user, service principal, managed identity, group, service principal profile, or the entire tenant), along with identity-specific details such as a user's principal name. This operation changes nothing; it only reads and returns state.

## Who can call it and at what scope

Results are scoped to the single warehouse and restore point identified in the request path — this is not a tenant-wide operation. The caller must have read or write permission on the warehouse. The required delegated scopes are Warehouse.Read.All, Warehouse.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

None stated beyond standard rate limiting: a 429 response includes a Retry-After header indicating how long to wait before retrying. If the specified restore point does not exist, or the caller lacks sufficient permissions, the request returns a RestorePointNotFound error.
