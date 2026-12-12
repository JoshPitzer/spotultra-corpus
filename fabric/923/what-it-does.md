---
plane: Fabric
spotultra_id: "923"
operation_id: Groups_GetGroup
capability: playbooks/playbook/get-group
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 923 — Groups_GetGroup

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns one group of a Playbook section: its description and the contexts it holds. Five operations share this GET route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `group`, while `contextRoot` selects fabric/922 (all groups of a section), `context` fabric/921 (one context), `section` fabric/924 (one section) and `content` fabric/920 (a context's package). `path` is the group's complete logical path, starting with the Playbook's display name, as fabric/922 lists it.

## What it returns or changes

Returns 200 with `description`, an empty string when none was authored, and `children`, whose `value` lists each context with its `type` and `path`, the complete unescaped logical path without a leading slash. The response type allows `continuationToken` and `continuationUri`, but the spec copy says pagination is not active, so they are omitted. Errors include `InvalidSectionPath`, `SectionNotFound` (the containing section) and `SectionGroupNotFound`.

## Who can call it and at what scope

The read is scoped to one group in one Playbook section. The caller must have an effective User or Curator role on the section. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Contexts are listed by path only; each context's summary and reference come from fabric/921. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
