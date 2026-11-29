---
plane: Fabric
spotultra_id: "228"
operation_id: Workspaces_DeprovisionIdentity
capability: workspaces-folders/workspace-identity/deprovision
method: POST
path: /v1/workspaces/{workspaceId}/deprovisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 228 — Workspaces_DeprovisionIdentity

## Commonly confused with

### Fabric 557 — Workspaces_ProvisionIdentity

This operation creates a workspace's identity rather than removing one; on a synchronous response it returns the new `applicationId` and `servicePrincipalId`, values this operation never returns since it only removes them.

Choose Fabric 557 when: a workspace does not yet have an identity and one needs to be created.
Choose this operation when: a workspace already has a provisioned identity that needs to be removed.
