---
plane: Graph
spotultra_id: "2"
operation_id: Graph_ListGroups
capability: directory/principals/list-groups
method: GET
path: /v1.0/groups
host: graph.microsoft.com
is_write: false
document: evidence
---

# Graph 2 — Graph_ListGroups

## Spec source

`tools/sources/authoring/directory/actions/principals.json` — the operation located by `"x-spotultra-spotultra-id": "2"` on the Graph plane.

## Documentation sources

### `tools/sources/authoring/directory/actions/principals.json` (spec record)

Returns the groups of the organization's directory. (`paths["/v1.0/groups"]["get"].summary`)
Required Scope: GroupMember.Read.All or Group.Read.All or Group.ReadWrite.All or Directory.Read.All or Directory.ReadWrite.All. (`paths["/v1.0/groups"]["get"].description`)

## Upstream source

- Repository: https://github.com/microsoftgraph/microsoft-graph-docs-contrib.git
- Commit: `2329b086341e67d36de55a5743af1a47224046ca`, committed 2026-11-13
- Location: `api-reference/v1.0/api/group-list.md` ## Permissions / ## HTTP request / ## Optional query parameters
- https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/2329b086341e67d36de55a5743af1a47224046ca/api-reference/v1.0/api/group-list.md
