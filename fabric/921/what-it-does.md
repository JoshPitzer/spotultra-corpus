---
plane: Fabric
spotultra_id: "921"
operation_id: Contexts_GetContext
capability: playbooks/playbook/get-context
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 921 — Contexts_GetContext

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns one context stored in a Playbook section: its summary and, for a reference context, its reference; with `include=content`, also the stored ZIP package of an uploaded-content context. Five operations share this GET route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `context`, while `content` selects fabric/920 (the package as a file), `contextRoot` fabric/922 (a section's groups), `group` fabric/923 (one group) and `section` fabric/924 (one section). `path` is the complete, case-sensitive logical path to the context, starting with the Playbook's display name and naming the section, context root, group and context.

## What it returns or changes

Returns 200 with `summary`, and for a reference context `reference` (`sourceType`, `itemType`, `locator` and its `identifiers`). The optional `include` query parameter accepts only `content`; with it, an uploaded-content context also returns `content`, with `type` and the base64 `data` of the stored ZIP package. Reference and summary-only contexts never return `content`. Errors include `InvalidRequest`, `InvalidSectionPath`, `SectionNotFound`, `SectionGroupNotFound` and `ContextNotFound`.

## Who can call it and at what scope

The read is scoped to one context in one Playbook. The caller must have an effective User or Curator role on the owning section; a Curator role on an ancestor section also counts, a User role on an ancestor does not. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. One context per call; the contexts of a group are listed by path with fabric/923. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
