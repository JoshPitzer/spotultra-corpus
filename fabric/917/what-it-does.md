---
plane: Fabric
spotultra_id: "917"
operation_id: Contexts_DeleteContext
capability: playbooks/playbook/delete-context
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 917 — Contexts_DeleteContext

## Operation

DELETE `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one context from a group in a Playbook section; the section and the group stay as they are. Three operations share this DELETE route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `context`, while `group` selects fabric/918 (delete a group) and `section` selects fabric/919 (delete a section). `path` is the complete, case-sensitive logical path to the context, starting with the Playbook's display name and naming the section, context root, group and context.

## What it returns or changes

A successful call returns 200 with no body. The whole context is removed: its summary and its uploaded content or reference. The request takes no body and, unlike fabric/918 and fabric/919, no `recursive` option. Errors include `InvalidRequest`, `InvalidSectionPath`, `SectionNotFound`, `SectionGroupNotFound` and `ContextNotFound`.

## Who can call it and at what scope

The change is scoped to one context in one Playbook. The caller must have an effective Curator role on the owning section or an ancestor. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. One context per call; to remove a group together with every context in it, use fabric/918 with `recursive` set to true. The spec copy says nothing about recovering a deleted context. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
