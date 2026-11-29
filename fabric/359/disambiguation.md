---
plane: Fabric
spotultra_id: "359"
operation_id: ExternalDataSharesProvider_ListExternalDataSharesInItem
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

## Commonly confused with

### Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

Standard-versus-admin path difference: sibling 89 lists external data shares tenant-wide, across every workspace and item, and requires Fabric administrator or service principal access.

Choose Fabric 89 when: the goal is a tenant-wide list of external data shares, and the caller is a Fabric administrator or a service principal with tenant-wide access.
Choose this operation when: the goal is the external data shares that exist for one particular item, and the caller only has (or only needs) read and reshare permission on that item, not tenant administrator rights.

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

List/get/create/update/delete difference: sibling 360 creates a brand-new external data share for a path or paths in a specific item (a write, POST).

Choose Fabric 360 when: the goal is to start sharing a path or paths in this item with an external recipient.
Choose this operation when: the goal is to see the external data shares that already exist for the item, not to create a new one.

### Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

List/get/create/update/delete difference: sibling 361 permanently deletes one specific external data share by its ID (a write, DELETE).

Choose Fabric 361 when: the goal is to remove the record of one already-identified external data share on the item.
Choose this operation when: the goal is to see all existing external data shares for the item, not to remove one.

### Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

List/get/create/update/delete difference: sibling 362 retrieves the details of exactly one external data share, identified by its ID.

Choose Fabric 362 when: the ID of a specific external data share on this item is already known and only its details are needed.
Choose this operation when: the full set of external data shares for the item is needed, not the detail of one already-identified share.

### Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 363 revokes one specific external data share tenant-wide, as a Fabric administrator (a write, POST), ending the recipient's access; it does not return a list.

Choose Fabric 363 when: the goal is to end a specific, already-identified external data share's access, acting as a Fabric administrator.
Choose this operation when: the goal is to see which external data shares exist on this item, not to revoke one.

### Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 364 revokes one specific external data share at item scope (a write, POST), ending the recipient's access; it does not return a list. NOTE: this sibling shares the identical `operationId` with Fabric 363 in the raw spec — the two are distinguished by path and scope (item-scoped versus tenant-wide admin), never by operationId.

Choose Fabric 364 when: the goal is to end a specific, already-identified external data share's access, using read and reshare permission on the item.
Choose this operation when: the goal is to see which external data shares exist on this item, not to revoke one.
