---
plane: Fabric
spotultra_id: "318"
operation_id: Workspaces_GrantAdminTemporaryAccess
capability: user-access/temporary-access/grant
method: POST
path: /v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 318 — Workspaces_GrantAdminTemporaryAccess

## 1. Investigating a reported issue in a user's personal workspace

A user reports a problem with an item stored in their own "My Workspace," and a tenant administrator needs to look directly into that workspace to diagnose it. Granting temporary admin access provides a bounded 24-hour window to do so.

## 2. Supporting a compliance or security review

A tenant admin has been asked to review the contents of a specific departing employee's personal workspace as part of an offboarding or compliance check. Granting temporary access lets the admin inspect the workspace without a permanent role assignment lingering afterward.

## 3. Automated audit access via a service principal

An automated governance tool, authenticated as a service principal with tenant admin rights, needs to periodically obtain time-limited access into designated users' personal workspaces to run compliance scans. Calling this operation grants that bounded access for each scan.
