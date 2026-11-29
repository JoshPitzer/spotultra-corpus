---
plane: Fabric
spotultra_id: "46"
operation_id: Domains_DeleteDomain
capability: domains/domains/delete
method: DELETE
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 46 — Domains_DeleteDomain

## Spec source

`tools/sources/authoring/domains/actions/domains.json` — the operation located by `"x-spotultra-spotultra-id": "46"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domains.json` (spec record)

Summary: "Deletes the specified domain." (`paths["/v1/admin/domains/{domainId}"]["delete"].summary`)
Permissions: "The caller must be a Fabric administrator." (`paths["/v1/admin/domains/{domainId}"]["delete"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}"]["delete"].description`)
Limitations: "Maximum 25 requests per one minute per principal." (`paths["/v1/admin/domains/{domainId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/delete-domain

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/admin/domains/{domainId}`. Response 200 OK has no body.
