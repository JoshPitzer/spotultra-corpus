---
plane: Fabric
spotultra_id: "926"
operation_id: Groups_CreateOrUpdateGroup
capability: playbooks/playbook/create-or-update-group
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 926 — Groups_CreateOrUpdateGroup

## Operation

PUT `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates or replaces a group in a Playbook section, or renames a group. Without the `x-ms-rename-source` header the call creates or replaces the group at `path`; with it, the group at the header's path is renamed to `path`. Three operations share this PUT route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `group`, while `context` selects fabric/925 (create or replace a context) and `section` selects fabric/927 (create, update or rename a section). `path` is the group's complete logical path, starting with the Playbook's display name.

## What it returns or changes

To create or update, the body carries `description` (at most 4,000 characters); leaving it out resets the description to an empty string. To rename, the body is left out and `x-ms-rename-source` holds the group's current complete logical path, ASCII percent-encoded, including the root, with literal `/` separators. Returns 201 when the group is created or renamed and 200 when an existing group is updated; the spec copy documents no response body. Errors include `InvalidRequest`, `InvalidSectionPath`, `SectionNotFound` (the containing section), `SectionGroupAlreadyExists` (the target group already exists) and `SectionOperationInProgress` (a conflicting section operation is in progress).

## Who can call it and at what scope

The change is scoped to one group in one Playbook section. The caller must have an effective Curator role on the section. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. The containing section must exist. The request carries only the description; the spec copy does not say whether replacing a group affects the contexts it holds. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
