---
plane: Fabric
spotultra_id: "920"
operation_id: Contexts_GetContextContent
capability: playbooks/playbook/get-context-content
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 920 — Contexts_GetContextContent

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Downloads the stored ZIP package of an uploaded-content context in a Playbook section, as a file. Five operations share this GET route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `content`, while `context` selects fabric/921 (the context as JSON), `contextRoot` fabric/922 (a section's groups), `group` fabric/923 (one group) and `section` fabric/924 (one section). `path` is the complete, case-sensitive logical path to the context, starting with the Playbook's display name and naming the section, context root, group and context.

## What it returns or changes

Returns 200 with the ZIP package itself as the response body, not JSON. The `Content-Disposition` header marks it as a download and names the file after the context, without `.md` and with `.zip` added. Markdown and plain text uploaded with fabric/925 are stored as ZIP packages, so a ZIP is returned for them too. A reference or summary-only context has no downloadable content and returns `ContextContentNotFound`. Other errors include `InvalidRequest`, `InvalidSectionPath`, `SectionNotFound` and `ContextNotFound`.

## Who can call it and at what scope

The read is scoped to one context in one Playbook. The caller must have an effective User or Curator role on the owning section; a Curator role on an ancestor section also counts, a User role on an ancestor does not. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Only the content is returned; the summary and any reference come from fabric/921. One context per call. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
