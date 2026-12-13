---
plane: Fabric
spotultra_id: "922"
operation_id: Groups_ListGroups
capability: playbooks/playbook/list-groups
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 922 — Groups_ListGroups

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the groups of a Playbook section, in the section's group order. Groups sit in the section's context root and hold its contexts. Five operations share this GET route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `contextRoot`, while `section` selects fabric/924 (a section's description and immediate children), `group` fabric/923 (one group), `context` fabric/921 (one context) and `content` fabric/920 (a context's package). `path` is a complete logical path starting with the Playbook's display name; the spec copy does not say whether it names the section or its context root, whose path fabric/924 returns as the section's first child.

## What it returns or changes

Returns 200 with `children`, whose `value` lists each group with its `type` and `path`, the complete unescaped logical path without a leading slash. The response type allows `continuationToken` and `continuationUri`, but the spec copy says pagination is not active, so they are omitted. Errors include `InvalidSectionPath` and `SectionNotFound`.

## Who can call it and at what scope

The read is scoped to one section of one Playbook. The caller must have an effective User or Curator role on the section. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Group paths only; each group's description and contexts come from fabric/923. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
