---
plane: Fabric
spotultra_id: "89"
operation_id: ExternalDataSharesProvider_ListExternalDataShares
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/admin/items/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

## Commonly confused with

### Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

Standard-versus-admin path difference: sibling 359 lists external data shares scoped to one specific item in one workspace, not the whole tenant.

Choose Fabric 359 when: the goal is the external data shares that exist for one particular item, and the caller only has (or only needs) read and reshare permission on that item, not tenant administrator rights.
Choose this operation when: the goal is a tenant-wide list of external data shares, and the caller is a Fabric administrator or a service principal with tenant-wide access.

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

List/get/create/update/delete difference: sibling 360 creates a brand-new external data share for a path or paths in a specific item (a write, POST).

Choose Fabric 360 when: the goal is to start sharing a path or paths in an item with an external recipient.
Choose this operation when: the goal is to see the external data shares that already exist, not to create a new one.

### Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

List/get/create/update/delete difference: sibling 361 permanently deletes one specific external data share by its ID (a write, DELETE).

Choose Fabric 361 when: the goal is to remove the record of one already-identified external data share.
Choose this operation when: the goal is to see all existing external data shares tenant-wide, not to remove one.

### Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

List/get/create/update/delete difference: sibling 362 retrieves the details of exactly one external data share, identified by its ID.

Choose Fabric 362 when: the ID of a specific external data share is already known and only its details are needed.
Choose this operation when: the full tenant-wide set of external data shares is needed, not the detail of one already-identified share.

### Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 363 revokes one specific external data share tenant-wide (a write, POST), ending the recipient's access; it does not return a list.

Choose Fabric 363 when: the goal is to end a specific, already-identified external data share's access, acting as a Fabric administrator.
Choose this operation when: the goal is to see which external data shares exist, not to revoke one.

### Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

List/get/create/update/delete difference: sibling 364 revokes one specific external data share at item scope (a write, POST), ending the recipient's access; it does not return a list. NOTE: this sibling shares the identical `operationId` with Fabric 363 in the raw spec — the two are distinguished by path and scope (item-scoped versus tenant-wide admin), never by operationId.

Choose Fabric 364 when: the goal is to end a specific, already-identified external data share's access, acting with read and reshare permission on the item rather than tenant administrator rights.
Choose this operation when: the goal is to see which external data shares exist tenant-wide, not to revoke one.
