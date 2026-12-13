---
plane: Fabric
spotultra_id: "919"
operation_id: Sections_DeleteSection
capability: playbooks/playbook/delete-section
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 919 — Sections_DeleteSection

## Operation

DELETE `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a section of a Playbook. By default the section must contain no child section and no stored context; with `recursive` set to true, the section and everything beneath it are deleted. Three operations share this DELETE route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `section`, while `context` selects fabric/917 (delete one context) and `group` selects fabric/918 (delete a group). `path` is the section's complete logical path, starting with the Playbook's display name and made of slash-separated segments.

## What it returns or changes

A successful call returns 200 with no body. `recursive` is an optional boolean, false by default; when true, the child sections, groups and contexts beneath the section are deleted with it. Errors include `InvalidRequest`, `InvalidSectionPath`, `SectionNotFound`, `SectionNotEmpty` (the section still holds a child section or a stored context and `recursive` is not true) and `SectionOperationInProgress` (a conflicting section operation is in progress).

## Who can call it and at what scope

The change is scoped to one section of one Playbook and what lies beneath it. The caller must have an effective Curator role on the section. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. One section per call; to delete the whole Playbook item, use fabric/853, and to reconcile many sections at once, send a definition with fabric/901. The spec copy says nothing about recovering a deleted section. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
