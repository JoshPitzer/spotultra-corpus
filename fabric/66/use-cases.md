---
plane: Fabric
spotultra_id: "66"
operation_id: ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails
capability: external-data-shares/share-invitations/get
method: GET
path: /v1/externalDataShares/invitations/{invitationId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

## 1. Verifying who sent a data share before trusting it

A recipient gets an external data share invitation and wants to confirm the sender is really who they claim to be before going any further. Retrieving the invitation's details returns the provider tenant's display name and verified domain name, letting the recipient confirm the source before proceeding.

## 2. Reviewing what's included in a share

Before accepting an external data share, a data engineer wants to know exactly which folders or tables were shared, not just that a share exists. Retrieving the invitation's details lists every shared path along with its type and name, giving the full picture of what would be brought in.

## 3. Gathering the path IDs needed to accept

A recipient is preparing to accept an external data share and set up shortcuts to specific paths, and the acceptance call requires knowing each path's ID. Retrieving the invitation's details returns the `pathId` for every shared folder or table, supplying exactly what's needed to build the acceptance request.
