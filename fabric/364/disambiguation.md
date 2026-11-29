---
plane: Fabric
spotultra_id: "364"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

## Commonly confused with

### Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

List/get/create/update/delete difference: sibling 89 lists all external data shares tenant-wide; it does not revoke anything.

Choose Fabric 89 when: the goal is to see which external data shares exist tenant-wide, for example to find the one to revoke.
Choose this operation when: the specific external data share on this item to revoke has already been identified.

### Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

List/get/create/update/delete difference: sibling 359 lists all external data shares for this item; it does not revoke anything.

Choose Fabric 359 when: the goal is to see the external data shares that exist for this item, for example to find the one to revoke.
Choose this operation when: the specific external data share on this item to revoke has already been identified.

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

List/get/create/update/delete difference: sibling 360 creates a brand-new external data share (a write, POST); it grants access rather than ending it.

Choose Fabric 360 when: the goal is to start a new external data share on this item.
Choose this operation when: the goal is to end an already-existing external data share's access.

### Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

List/get/create/update/delete difference: sibling 361 permanently deletes an external data share's record (a write, DELETE), rather than revoking its access while preserving the record.

Choose Fabric 361 when: the goal is to remove the share's record from the item entirely.
Choose this operation when: the goal is to end the recipient's access irreversibly while keeping the share's record.

### Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

List/get/create/update/delete difference: sibling 362 retrieves the details of one external data share; it does not change its state.

Choose Fabric 362 when: the goal is to read a share's current details, not change them.
Choose this operation when: the goal is to end the share's access.

### Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

Standard-versus-admin path difference: this operation operates at item-scoped scope (`/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke`), requiring only read and reshare permission on the item; sibling 363 (the same operationId in the raw spec) operates at tenant-wide admin scope instead (`/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke`), requiring the caller to be a Fabric administrator. NOTE: both ids share the identical `operationId` in the raw spec — distinguish by path and scope, never by operationId.

Choose Fabric 363 when: the caller is a Fabric administrator revoking a share on any workspace's item tenant-wide, not only items they personally own.
Choose this operation when: the caller is the item owner or holds read and reshare permission on the item, not tenant administrator rights, and wants to revoke a share on their own item.
