---
plane: Fabric
spotultra_id: "363"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

## 1. Security incident response

A Fabric administrator learns that an external recipient's credentials may have been compromised and needs to immediately cut off that recipient's access to shared data in a workspace the administrator doesn't personally manage. Revoking the external data share at admin scope ends the access right away.

## 2. Enforcing a tenant policy decision

After a compliance review flags an external data share as violating tenant policy, a Fabric administrator needs to shut it down regardless of which workspace or item owner created it. Revoking the share at admin scope lets the administrator act without needing item-level permissions.

## 3. Offboarding an external partner tenant-wide

An organization ends a relationship with an external partner and a Fabric administrator needs to make sure every relevant external data share the partner could still use is revoked across the tenant, not just the ones in workspaces the administrator happens to have direct access to. Revoking each share at admin scope accomplishes this centrally.
