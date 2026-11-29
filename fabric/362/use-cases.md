---
plane: Fabric
spotultra_id: "362"
operation_id: ExternalDataSharesProvider_GetExternalDataShare
capability: external-data-shares/external-data-shares/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

## 1. Confirming acceptance status

An item owner wants to know whether an external recipient has accepted a particular sharing invitation yet. Getting the external data share by its ID shows its current status — Pending, Active, Revoked, or InvitationExpired — and, once accepted, the accepting tenant's ID.

## 2. Verifying share contents before escalating

Someone reviewing a flagged external data share needs to know exactly which paths it covers and who the recipient is before deciding to revoke or delete it. Getting the share by ID returns its full record: paths, creator, recipient, and expiration.

## 3. Re-checking a share's invitation URL

An item owner needs to resend or reference the invitation link for a specific external data share they already created. Getting the share by ID returns its invitationUrl along with the rest of its details.
