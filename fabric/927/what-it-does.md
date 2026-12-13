---
plane: Fabric
spotultra_id: "927"
operation_id: Sections_CreateOrUpdateSection
capability: playbooks/playbook/create-or-update-section
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 927 — Sections_CreateOrUpdateSection

## Operation

PUT `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates or replaces a section of a Playbook, or renames a section within its current parent. Without the `x-ms-rename-source` header the call creates or replaces the section at `path`; with it, the section at the header's path is renamed to `path`. Three operations share this PUT route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `section`, while `group` selects fabric/926 (create, update or rename a group) and `context` selects fabric/925 (create or replace a context). `path` is the section's complete logical path, starting with the Playbook's display name and made of slash-separated segments.

## What it returns or changes

To create or update, the body carries `description` (at most 4,000 characters); leaving it out resets the description to an empty string. To rename, the body is left out and `x-ms-rename-source` holds the section's current complete logical path, ASCII percent-encoded, including the root, with literal `/` separators. Returns 201 when the section is created or renamed and 200 when an existing section is updated; the spec copy documents no response body. Errors include `InvalidRequest`, `InvalidSectionPath`, `SectionNotFound`, `SectionLimitExceeded` (a section resource limit was exceeded) and `SectionOperationInProgress` (a conflicting section operation is in progress).

## Who can call it and at what scope

The change is scoped to one section of one Playbook. The caller must have an effective Curator role on the section or an ancestor. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. A rename changes only the last segment, within the same parent; the spec copy defines no move to another parent. The spec copy names `SectionLimitExceeded` but gives no figures for the limits. Roles on the new section are granted separately with fabric/900. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
