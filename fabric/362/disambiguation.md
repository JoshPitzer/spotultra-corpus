---
plane: Fabric
spotultra_id: "362"
operation_id: ExternalDataSharesProvider_GetExternalDataShare
capability: external-data-shares/external-data-shares/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

## Commonly confused with

### Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

List/get/create/update/delete difference: sibling 89 returns every external data share tenant-wide, not the details of one already-identified share.

Choose Fabric 89 when: the ID of the share isn't known yet and the goal is to find it among all shares in the tenant.
Choose this operation when: the ID of the external data share is already known and only its details are needed.

### Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

List/get/create/update/delete difference: sibling 359 returns every external data share that exists for an item, not the details of one already-identified share.

Choose Fabric 359 when: the ID of the share isn't known yet and the goal is to find it among the item's shares.
Choose this operation when: the ID of the external data share is already known and only its details are needed.

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

List/get/create/update/delete difference: sibling 360 creates a brand-new external data share (a write, POST); it does not retrieve an existing one.

Choose Fabric 360 when: the goal is to start a new external data share for a path or paths in this item.
Choose this operation when: the goal is to retrieve the details of an external data share that already exists.

### Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

List/get/create/update/delete difference: sibling 361 permanently deletes an external data share by its ID (a write, DELETE); it does not return its details.

Choose Fabric 361 when: the goal is to remove the share's record, not read it.
Choose this operation when: the goal is to read the share's current details.

### Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 363 revokes an external data share tenant-wide, as a Fabric administrator (a write, POST), ending the recipient's access rather than returning the share's details.

Choose Fabric 363 when: the goal is to end the share's access irreversibly, acting as a Fabric administrator.
Choose this operation when: the goal is to read the share's current details, not change its state.

### Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 364 revokes an external data share at item scope (a write, POST), ending the recipient's access rather than returning the share's details. NOTE: this sibling shares the identical `operationId` with Fabric 363 in the raw spec — the two are distinguished by path and scope (item-scoped versus tenant-wide admin), never by operationId.

Choose Fabric 364 when: the goal is to end the share's access irreversibly, using read and reshare permission on the item.
Choose this operation when: the goal is to read the share's current details, not change its state.
