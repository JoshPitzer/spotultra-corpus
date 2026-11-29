---
plane: Fabric
spotultra_id: "557"
operation_id: Workspaces_ProvisionIdentity
capability: workspaces-folders/workspace-identity/provision
method: POST
path: /v1/workspaces/{workspaceId}/provisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 557 — Workspaces_ProvisionIdentity

## Commonly confused with

### Fabric 228 — Workspaces_DeprovisionIdentity

This operation removes a workspace's existing identity rather than creating one; it is used once the identity is no longer needed and returns no identity data, only long-running-operation tracking headers on a 202.

Choose Fabric 228 when: a workspace already has a provisioned identity that needs to be removed.
Choose this operation when: a workspace does not yet have an identity and one needs to be created.
