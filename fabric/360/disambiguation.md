---
plane: Fabric
spotultra_id: "360"
operation_id: ExternalDataSharesProvider_CreateExternalDataShare
capability: external-data-shares/external-data-shares/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

## Commonly confused with

### Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

List/get/create/update/delete difference: sibling 89 lists all external data shares tenant-wide; it does not create anything.

Choose Fabric 89 when: the goal is to see the external data shares that already exist across the tenant.
Choose this operation when: the goal is to create a brand-new external data share for a path or paths in this item.

### Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

List/get/create/update/delete difference: sibling 359 lists all external data shares that already exist for this item; it does not create anything.

Choose Fabric 359 when: the goal is to see the external data shares that already exist for this item.
Choose this operation when: the goal is to create a brand-new external data share for a path or paths in this item.

### Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

List/get/create/update/delete difference: sibling 361 permanently deletes an already-existing external data share by its ID (a write, DELETE).

Choose Fabric 361 when: the goal is to remove the record of an external data share that already exists.
Choose this operation when: the goal is to create a new external data share, not remove an existing one.

### Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

List/get/create/update/delete difference: sibling 362 retrieves the details of one already-existing external data share by its ID; it does not create anything.

Choose Fabric 362 when: the goal is to look up details of an external data share that already exists.
Choose this operation when: the goal is to create a brand-new external data share.

### Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 363 revokes an already-existing external data share tenant-wide, as a Fabric administrator (a write, POST), ending access rather than granting it.

Choose Fabric 363 when: the goal is to end an already-existing external data share's access.
Choose this operation when: the goal is to grant new external access by creating a share.

### Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 364 revokes an already-existing external data share at item scope (a write, POST), ending access rather than granting it. NOTE: this sibling shares the identical `operationId` with Fabric 363 in the raw spec — the two are distinguished by path and scope (item-scoped versus tenant-wide admin), never by operationId.

Choose Fabric 364 when: the goal is to end an already-existing external data share's access, using read and reshare permission on the item.
Choose this operation when: the goal is to grant new external access by creating a share.
