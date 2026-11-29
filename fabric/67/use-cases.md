---
plane: Fabric
spotultra_id: "67"
operation_id: ExternalDataSharesRecipient_AcceptExternalDataShareInvitation
capability: external-data-shares/share-invitations/accept
method: POST
path: /v1/externalDataShares/invitations/{invitationId}/accept
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

## 1. Onboarding a partner's shared dataset

A company has received an external data share invitation from a business partner and, after confirming its contents, wants that data accessible inside its own Lakehouse. Accepting the invitation creates OneLake shortcuts in the specified item pointing at each shared path, making the partner's data browsable alongside the company's own tables and files.

## 2. Connecting shared folders into a target workspace item

A data engineer needs shared external folders to land under a specific `Files/` path in one of their team's items, with shortcut names that match their internal naming conventions. Accepting the invitation with a `ShortcutCreation` payload lets the engineer choose both the target path and the name of each resulting shortcut.

## 3. Completing a cross-tenant data-sharing workflow

After reviewing an invitation's provider details and path list, a recipient is ready to finish the process and start using the shared data. Accepting the invitation in one call both confirms acceptance and materializes the shared paths as shortcuts, returning the workspace, item, path, and name of each one created so the recipient can confirm the setup succeeded.
