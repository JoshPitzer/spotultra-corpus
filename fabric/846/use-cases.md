---
plane: Fabric
spotultra_id: "846"
operation_id: Items_UpdateShareDefinition
capability: shares/share/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 846 — Items_UpdateShareDefinition

## 1. Adding a recipient

A producer exports the current definition with fabric/845, adds a recipient to the decoded part, and sends the updated parts with this operation. Afterwards fabric/789 shows a higher `shareVersion`.

## 2. Filling an empty share

A share was created with fabric/844 without a definition. The owner calls this operation with the assets and recipients, then reads the share with fabric/789 to get the invitation URL that now exists.

## 3. Extending an expiration

A share is about to expire. The owner edits the expiration policy in the definition to a later UTC date and calls this operation; a past date would fail with `InvalidExpirationDateTime`.
