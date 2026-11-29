---
plane: Fabric
spotultra_id: "154"
operation_id: Workspaces_AssignToDomain
capability: workspaces-folders/domain-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToDomain
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 154 — Workspaces_AssignToDomain

## Use this when

- A workspace needs to be placed into a domain so it is organized alongside other workspaces belonging to the same business unit, subject area, or governance boundary.
- A newly created workspace needs to be brought under an existing domain's policies and grouping right after it is set up.
- A workspace's domain membership needs to change — moving it from one domain to another by assigning it to the new one.
- Domain-level governance, reporting, or capacity policies need to apply to a workspace, and assigning it to the relevant domain is the mechanism for making that happen.
- An administrator or a workspace contributor with domain rights is organizing a set of workspaces into their proper domains as part of a tenant's data-governance structure.
