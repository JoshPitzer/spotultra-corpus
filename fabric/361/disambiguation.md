---
plane: Fabric
spotultra_id: "361"
operation_id: ExternalDataSharesProvider_DeleteExternalDataShare
capability: external-data-shares/external-data-shares/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

## Commonly confused with

### Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

List/get/create/update/delete difference: sibling 89 lists all external data shares tenant-wide; it does not delete anything.

Choose Fabric 89 when: the goal is to see the external data shares that exist across the tenant.
Choose this operation when: the goal is to permanently remove one already-identified external data share's record.

### Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

List/get/create/update/delete difference: sibling 359 lists all external data shares that exist for this item; it does not delete anything.

Choose Fabric 359 when: the goal is to see the external data shares that exist for this item, for example to find the ID of the one to delete.
Choose this operation when: the ID of the share to remove is already known and the goal is to delete its record.

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

List/get/create/update/delete difference: sibling 360 creates a brand-new external data share (a write, POST); it grants access rather than removing a record.

Choose Fabric 360 when: the goal is to start a new external data share for a path or paths in this item.
Choose this operation when: the goal is to permanently remove an existing external data share's record.

### Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

List/get/create/update/delete difference: sibling 362 retrieves the details of one external data share by its ID; it does not delete anything.

Choose Fabric 362 when: the goal is to look up the details of an external data share before deciding whether to remove it.
Choose this operation when: the decision to remove the share's record has already been made.

### Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 363 revokes an external data share tenant-wide, as a Fabric administrator (a write, POST), ending the recipient's access but leaving the share's record and history in place rather than deleting it.

Choose Fabric 363 when: the goal is to end a share's access irreversibly while keeping its record for audit purposes, acting as a Fabric administrator.
Choose this operation when: the goal is to remove the share's record from the item entirely.

### Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 364 revokes an external data share at item scope (a write, POST), ending the recipient's access but leaving the share's record and history in place rather than deleting it. NOTE: this sibling shares the identical `operationId` with Fabric 363 in the raw spec — the two are distinguished by path and scope (item-scoped versus tenant-wide admin), never by operationId.

Choose Fabric 364 when: the goal is to end a share's access irreversibly while keeping its record for audit purposes, using read and reshare permission on the item.
Choose this operation when: the goal is to remove the share's record from the item entirely.
