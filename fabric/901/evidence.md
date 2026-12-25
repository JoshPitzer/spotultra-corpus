---
plane: Fabric
spotultra_id: "901"
operation_id: Items_UpdatePlaybookDefinition
capability: playbooks/playbook/update-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 901 — Items_UpdatePlaybookDefinition

## Spec source

`tools/sources/authoring/playbooks/actions/playbook.json` — the operation located by `"x-spotultra-spotultra-id": "901"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `playbook/swagger.json` paths["/workspaces/{workspaceId}/playbooks/{playbookId}/updateDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/playbook/swagger.json

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, updates whose part was named `definition.json` succeeded, and one named `PlaybookV1.json`, as in the spec copy, was refused with 400 `CorruptedPayload`.
