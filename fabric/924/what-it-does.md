---
plane: Fabric
spotultra_id: "924"
operation_id: Sections_GetSection
capability: playbooks/playbook/get-section
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 924 — Sections_GetSection

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns one section of a Playbook: its description and its immediate children, the context root (always the first child) and any child sections. Five operations share this GET route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `section`, while `contextRoot` selects fabric/922 (the section's groups), `group` fabric/923 (one group), `context` fabric/921 (one context) and `content` fabric/920 (a context's package). `path` is the section's complete logical path, starting with the Playbook's display name and made of slash-separated segments.

## What it returns or changes

Returns 200 with `description`, an empty string when none was authored, and `children`, whose `value` lists each child with its `type` (`contextRoot` or `section`) and `path`, the complete unescaped logical path without a leading slash. Children the caller has no access to are left out. The response type allows `continuationToken` and `continuationUri`; the spec copy does not say whether pagination is active for this read. Errors include `InvalidSectionPath` and `SectionNotFound`.

## Who can call it and at what scope

The read is scoped to one section of one Playbook. The caller must have an effective Curator role on the section or an ancestor, or an effective User or Curator role on the section or a descendant; each child is filtered by the same rule. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Immediate children only; the whole hierarchy in one call comes from fabric/899, which needs read and write permissions on the Playbook item. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
