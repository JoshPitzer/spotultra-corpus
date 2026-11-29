---
plane: Graph
spotultra_id: "3"
operation_id: Graph_ListServicePrincipals
capability: directory/principals/list-service-principals
method: GET
path: /v1.0/servicePrincipals
host: graph.microsoft.com
is_write: false
document: evidence
---

# Graph 3 — Graph_ListServicePrincipals

## Spec source

`tools/sources/authoring/directory/actions/principals.json` — the operation located by `"x-spotultra-spotultra-id": "3"` on the Graph plane.

## Documentation sources

### `tools/sources/authoring/directory/actions/principals.json` (spec record)

Returns the service principals of the organization's directory. (`paths["/v1.0/servicePrincipals"]["get"].summary`)
Required Scope: Application.Read.All or Application.ReadWrite.All or Directory.Read.All or Directory.ReadWrite.All. (`paths["/v1.0/servicePrincipals"]["get"].description`)

## Upstream source

- Repository: https://github.com/microsoftgraph/microsoft-graph-docs-contrib.git
- Commit: `2329b086341e67d36de55a5743af1a47224046ca`, committed 2026-11-13
- Location: `api-reference/v1.0/api/serviceprincipal-list.md` ## Permissions / ## HTTP request / ## Optional query parameters
- https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/2329b086341e67d36de55a5743af1a47224046ca/api-reference/v1.0/api/serviceprincipal-list.md
