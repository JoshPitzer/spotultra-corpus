---
plane: Fabric
spotultra_id: "910"
operation_id: Policies_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 910 — Policies_Bulk_Add_(beta)

## Use this when

- I want a share to expire at a set time.
- A share has no expiration policy and needs one.
- I want to add a policy without rewriting the share definition.
