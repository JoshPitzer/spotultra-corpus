---
plane: Fabric
spotultra_id: "899"
operation_id: Items_GetPlaybookDefinition
capability: playbooks/playbook/get-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 899 — Items_GetPlaybookDefinition

## Spec source

`tools/sources/authoring/playbooks/actions/playbook.json` — the operation located by `"x-spotultra-spotultra-id": "899"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `playbook/swagger.json` paths["/workspaces/{workspaceId}/playbooks/{playbookId}/getDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/playbook/swagger.json

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, the general definition read (fabric/365) returned a Playbook's sections in a part named `definition.json`, not `PlaybookV1.json` as in the spec copy. This operation returned the same part, with `format` `PlaybookV1`.
