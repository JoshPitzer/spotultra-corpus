---
plane: Fabric
spotultra_id: "898"
operation_id: Items_CreatePlaybook
capability: playbooks/playbook/create-playbook
method: POST
path: /v1/workspaces/{workspaceId}/playbooks
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 898 — Items_CreatePlaybook

## Spec source

`tools/sources/authoring/playbooks/actions/playbook.json` — the operation located by `"x-spotultra-spotultra-id": "898"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `playbook/swagger.json` paths["/workspaces/{workspaceId}/playbooks"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/playbook/swagger.json

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, creates whose part was named `definition.json` succeeded, and one named `PlaybookV1.json`, as in the spec copy, was refused with 400 `CorruptedPayload`. A definition with no sections made an empty Playbook. Three creates without a definition, in two workspaces, were refused with 409 `MiqPlaybookCreationDisabled`.
