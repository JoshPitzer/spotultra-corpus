---
plane: Fabric
spotultra_id: "109"
operation_id: Workspaces_ListGitConnections
capability: tenant-inventory-audit/admin-workspaces/discover-git-connections
method: GET
path: /v1/admin/workspaces/discoverGitConnections
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 109 — Workspaces_ListGitConnections

## Use this when

- You're a Fabric administrator and need to know which workspaces across the tenant are connected to a Git repository.
- You're auditing source-control usage and need to see which Git provider — Azure DevOps or GitHub — each connected workspace uses.
- You need to confirm the repository, branch, and directory that a connected workspace is synced to, without opening the workspace itself.
- You're checking whether any workspaces are connected to a GitHub Enterprise instance with a custom data-residency domain.
- You're building a tenant-wide governance report of Git-based deployment practices and need to page through every discovered connection.
