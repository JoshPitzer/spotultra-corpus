---
plane: Fabric
spotultra_id: "551"
operation_id: Items_GetOrgApp
capability: apps/org-apps/get
method: GET
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 551 — Items_GetOrgApp

## Use this when

- You already know an OrgApp's ID and want its current display name, description, and other properties.
- You want to confirm which folder an OrgApp currently lives in.
- You need to check an OrgApp's applied sensitivity label or tags before taking further action on it.
- You want to look up an OrgApp's OneLake root path for a specific, already-identified item.
- You need to verify that an OrgApp still exists and is accessible before performing another operation on it.
