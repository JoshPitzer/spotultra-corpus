---
plane: Fabric
spotultra_id: "55"
operation_id: Domains_UnassignAllDomainWorkspaces
capability: domains/domain-workspaces/unassign-all
method: POST
path: /v1/admin/domains/{domainId}/unassignAllWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 55 — Domains_UnassignAllDomainWorkspaces

## 1. Retiring a domain that is no longer needed

An organization decides a domain is obsolete after a reorganization. Before deleting the domain, an administrator clears every workspace out of it in one call, so those workspaces are free to be reassigned to their new, correct domains.

## 2. Resetting a domain's membership before a clean rebuild

A domain's workspace assignments have drifted far from what governance policy now requires, with too many stale entries to review individually. An administrator clears the domain completely and then reassigns only the workspaces that belong there under the new policy.

## 3. Freeing workspaces ahead of a domain restructuring project

A company is consolidating several domains into fewer, broader ones. An administrator empties each domain slated for consolidation using this operation, so its workspaces can then be assigned into the new consolidated domain structure.
