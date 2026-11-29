---
plane: Fabric
spotultra_id: "228"
operation_id: Workspaces_DeprovisionIdentity
capability: workspaces-folders/workspace-identity/deprovision
method: POST
path: /v1/workspaces/{workspaceId}/deprovisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 228 — Workspaces_DeprovisionIdentity

## Use this when

- A workspace's managed identity is no longer needed and should be removed so nothing in the workspace can authenticate as it any more.
- A workspace is being decommissioned or repurposed and its identity, along with its application ID and service principal ID, should be cleaned up.
- A security review determines that a workspace identity was provisioned unnecessarily and should be removed to reduce the number of standing identities in the tenant.
- Items that previously used the workspace's identity for authentication have been reconfigured to use a different method, and the now-unused identity should be removed.
- An administrator is retiring workspace-level managed identities that are no longer part of the intended authentication design.
