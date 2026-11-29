---
plane: Graph
spotultra_id: "1"
operation_id: Graph_ListUsers
capability: directory/principals/list-users
method: GET
path: /v1.0/users
host: graph.microsoft.com
is_write: false
document: evidence
---

# Graph 1 — Graph_ListUsers

## Spec source

`tools/sources/authoring/directory/actions/principals.json` — the operation located by `"x-spotultra-spotultra-id": "1"` on the Graph plane.

## Documentation sources

### `tools/sources/authoring/directory/actions/principals.json` (spec record)

Returns the users of the organization's directory. (`paths["/v1.0/users"]["get"].summary`)
Required Scope: User.ReadBasic.All or User.Read.All or User.ReadWrite.All or Directory.Read.All or Directory.ReadWrite.All. (`paths["/v1.0/users"]["get"].description`)

## Upstream source

- Repository: https://github.com/microsoftgraph/microsoft-graph-docs-contrib.git
- Commit: `2329b086341e67d36de55a5743af1a47224046ca`, committed 2026-11-13
- Location: `api-reference/v1.0/api/user-list.md` ## Permissions / ## HTTP request / ## Optional query parameters
- https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/2329b086341e67d36de55a5743af1a47224046ca/api-reference/v1.0/api/user-list.md
