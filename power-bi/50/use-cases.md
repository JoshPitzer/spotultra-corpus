---
plane: PowerBI
spotultra_id: "50"
operation_id: Profiles_DeleteProfileAsAdmin
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/admin/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 50 — Profiles_DeleteProfileAsAdmin

## 1. Removing a profile belonging to another team's app

A tenant administrator discovers a service principal profile, owned by an app registration managed by a different team, that needs to be removed for policy reasons. Deleting it as an admin doesn't require cooperation from the owning service principal.

## 2. Cleaning up abandoned profiles after an app is retired

An app registration that used to create service principal profiles has been retired, leaving profiles behind with no active owner to clean them up. A tenant administrator deletes those leftover profiles directly through the admin API.

## 3. Enforcing an organization-wide governance decision

During a tenant-wide audit of service principal profiles, an administrator identifies a specific profile that violates policy and needs to be removed immediately. Deleting it as an admin removes it regardless of which service principal created it.
