---
plane: Fabric
spotultra_id: "67"
operation_id: ExternalDataSharesRecipient_AcceptExternalDataShareInvitation
capability: external-data-shares/share-invitations/accept
method: POST
path: /v1/externalDataShares/invitations/{invitationId}/accept
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

## Commonly confused with

### Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

This id accepts an external data share invitation on the recipient's behalf, creating OneLake shortcuts to the shared data in a specified workspace item (POST); Fabric 66 retrieves a single invitation's details — the provider tenant and shared paths — without changing anything (GET).

Choose Fabric 66 when: the goal is only to look up an invitation's details before deciding whether to accept it.
Choose this operation when: the invitation has already been reviewed and the goal is to accept it and create shortcuts to the shared data.
