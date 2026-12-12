---
plane: Fabric
spotultra_id: "918"
operation_id: Groups_DeleteGroup
capability: playbooks/playbook/delete-group
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 918 — Groups_DeleteGroup

## Operation

DELETE `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a group from a Playbook section. By default the group must be empty; with `recursive` set to true, the group and every context it holds are deleted. Three operations share this DELETE route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `group`, while `context` selects fabric/917 (delete one context) and `section` selects fabric/919 (delete a section). `path` is the group's complete logical path, starting with the Playbook's display name, as fabric/922 lists it.

## What it returns or changes

A successful call returns 200 with no body. `recursive` is an optional boolean, false by default. Errors include `InvalidSectionPath`, `SectionNotFound` (the containing section), `SectionGroupNotFound`, `SectionGroupNotEmpty` (the group still holds contexts and `recursive` is not true) and `SectionOperationInProgress` (a conflicting section operation is in progress).

## Who can call it and at what scope

The change is scoped to one group in one Playbook section. The caller must have an effective Curator role on the section. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. The section and its other groups stay; to remove the whole section, use fabric/919. A recursive delete removes every context in the group in one call, and the spec copy says nothing about recovering them. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
