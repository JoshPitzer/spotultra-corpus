---
plane: PowerBI
spotultra_id: "50"
operation_id: Profiles_DeleteProfileAsAdmin
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/admin/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 50 — Profiles_DeleteProfileAsAdmin

## Use this when

- A tenant administrator needs to remove a service principal profile that belongs to an app the admin doesn't control directly, such as one built by another team.
- A tenant administrator is cleaning up orphaned or abandoned service principal profiles left behind by an app registration that's no longer in use.
- A tenant administrator is enforcing a governance decision to remove a specific profile identified during an organization-wide audit.
- A tenant administrator needs to delete a profile as part of decommissioning a service principal entirely, without depending on that service principal to delete its own profiles first.
