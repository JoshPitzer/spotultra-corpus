---
plane: Fabric
spotultra_id: "109"
operation_id: Workspaces_ListGitConnections
capability: tenant-inventory-audit/admin-workspaces/discover-git-connections
method: GET
path: /v1/admin/workspaces/discoverGitConnections
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 109 — Workspaces_ListGitConnections

## 1. Auditing Git-based deployment practices tenant-wide

A Fabric administrator wants to understand how widely Git integration is used across the organization's workspaces, and which providers are in play. Calling this operation returns every discovered connection along with its Azure DevOps or GitHub details.

## 2. Verifying which repository and branch a workspace syncs to

A governance reviewer needs to confirm exactly which repository, branch, and directory a set of workspaces are connected to, without opening each workspace individually. The Git connection details in the response answer that directly.

## 3. Checking for GitHub Enterprise data-residency connections

An administrator needs to confirm whether any workspace is connected to a GitHub Enterprise instance using a custom data-residency domain, as part of a data-residency compliance check. The `customDomainName` field on GitHub connection entries surfaces exactly that.
