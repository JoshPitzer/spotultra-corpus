---
plane: Fabric
spotultra_id: "361"
operation_id: ExternalDataSharesProvider_DeleteExternalDataShare
capability: external-data-shares/external-data-shares/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

## Operation

DELETE `/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one specific external data share, identified by its ID, from the specified item in the specified workspace. The share, its recipient, its status, and its invitation are removed from the record entirely — this is a deletion of the share object itself, not simply a status change on an otherwise-preserved record.

## What it returns or changes

Removes the named external data share from the tenant's records for that item. A successful call returns 200 OK with no response body. After deletion, the share no longer appears when listing or getting external data shares for the item.

## Who can call it and at what scope

Caller-scoped to the specified item: the effect is limited to the one external data share, on the one item, named in the request; it does not affect shares on other items. The caller must have *read* and *reshare* permissions on that item. The call requires either the generic Item.ExternalDataShare.All delegated scope or an item-type-specific scope such as Lakehouse.ExternalDataShare.All, and the tenant's *External data sharing* admin switch must be enabled for the calling principal. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 10 requests per minute.
