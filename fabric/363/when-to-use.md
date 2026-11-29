---
plane: Fabric
spotultra_id: "363"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

## Use this when

- I'm a Fabric administrator and need to shut off a specific external data share on a workspace or item I don't personally own.
- A security concern requires immediately ending an external recipient's access to shared data, tenant-wide, regardless of who owns the item.
- I need to enforce a tenant-wide decision to stop external sharing on a specific share identified during an audit.
- I'm acting on behalf of the tenant, not as the item's owner, to end one external data share's access permanently.
- I need to revoke a share while keeping its record intact for later reference, rather than deleting it outright.
