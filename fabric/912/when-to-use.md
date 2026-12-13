---
plane: Fabric
spotultra_id: "912"
operation_id: Policies_Update_(beta)
capability: shares/share/update
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/{sharePolicyId}/update?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 912 — Policies_Update_(beta)

## Use this when

- I want to extend or shorten a share's expiration.
- I want to change a share policy without removing and re-adding it.
- A share is about to expire and should stay available longer.
