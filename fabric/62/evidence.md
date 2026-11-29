---
plane: Fabric
spotultra_id: "62"
operation_id: Domains_ListDomains
capability: domains/domains/list
method: GET
path: /v1/admin/domains
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 62 — Domains_ListDomains

## Spec source

`tools/sources/authoring/domains/actions/domains.json` — the operation located by `"x-spotultra-spotultra-id": "62"` on the Fabric plane.

Note: before the 2026-11-14 refresh, the spec's `description` field for this operation was boilerplate copied from the standard-scope sibling (Fabric 44, `GET /v1/domains`), naming `Domain.Read.All` with no Fabric-administrator requirement. The refreshed spec copy states the Fabric-administrator permission and the `Tenant.Read.All`/`Tenant.ReadWrite.All` scopes quoted below, which match this operation's admin-scoped path.

## Documentation sources

### `tools/sources/authoring/domains/actions/domains.json` (spec record)

Summary: "Returns info for all domains." (`paths["/v1/admin/domains"]["get"].summary`)
Permissions: "The caller must be a Fabric administrator." (`paths["/v1/admin/domains"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/domains"]["get"].description`)
Limitations: "Maximum 25 requests per minute per principal." (`paths["/v1/admin/domains"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/list-domains

Note: this released operation takes no `preview` query parameter, as its spec copy and contract agree; the preview edition at the same path is fabric/64, which Microsoft no longer publishes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/domains`, with optional `nonEmptyOnly` and `withAssignedWorkspacesOnly` query parameters.
Response 200 OK `DomainsResponse` object: `domains` (array of `Domain`: id, displayName, description, parentDomainId, defaultLabelId).

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/domains"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `query_parameters.members[-preview]`
