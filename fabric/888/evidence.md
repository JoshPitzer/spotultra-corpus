---
plane: Fabric
spotultra_id: "888"
operation_id: Contexts_UpdateContext
capability: playbooks/playbook/update-context
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 888 — Contexts_UpdateContext

## Spec source

`tools/sources/authoring/playbooks/actions/playbook.json` — the operation located by `"x-spotultra-spotultra-id": "888"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `playbook/swagger.json` paths["/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}?resource=context"].patch
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/playbook/swagger.json

## Upstream change

The spec copy was brought to `playbook/swagger.json` paths["/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}?resource=context"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `query_parameters.members[resource].enum`
- `query_parameters.members[resource].fixed_value`
