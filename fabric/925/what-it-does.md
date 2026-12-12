---
plane: Fabric
spotultra_id: "925"
operation_id: Contexts_CreateOrUpdateContext
capability: playbooks/playbook/create-or-update-context
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 925 — Contexts_CreateOrUpdateContext

## Operation

PUT `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a context in a group of a Playbook section, or replaces an existing context entirely. The section and the group must already exist. Three operations share this PUT route on `sections/{path}` and are told apart by the required `resource` query parameter: this one is fixed to `context`, while `group` selects fabric/926 (create, update or rename a group) and `section` selects fabric/927 (create, update or rename a section). `path` is the complete, case-sensitive logical path to the context, starting with the Playbook's display name and naming the section, context root, group and context.

## What it returns or changes

The body needs `summary`, which must not be empty or only whitespace, can be at most 2,048 bytes in UTF-8, and is stored exactly as sent. It may also carry either `content` or `reference`, not both; with neither, the context holds only its summary. `content` has a `type` (`application/zip`, `text/markdown` or `text/plain`) and base64 `data` that decodes to between 1 byte and 5 MiB; Markdown and plain text must be valid UTF-8 and are stored as ZIP packages, which every later read returns. `reference` names an external source by `sourceType` (`FabricIQ`, `WorkIQ`, `FoundryIQ`, `ConnectorIQ` or `WebIQ`), which must match the family of its `itemType` (such as `Report`, `SemanticModel`, `File`, `Site`, `KnowledgeBase` or `WebIQItem`), the `identifiers` that item type requires, and an optional `locator`, an absolute HTTPS address of at most 2,048 characters without user information, query or fragment, which is recorded but never visited. Returns 201 when the context is created and 200 when an existing one is replaced; the spec copy documents no response body. Errors include `InvalidRequest`, `InvalidSectionPath`, `InvalidContextSummary`, `InvalidContextPackage` and `SectionNotFound`.

## Who can call it and at what scope

The change is scoped to one context in one Playbook. The caller must have an effective Curator role on the owning section or an ancestor. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. A replace is complete: content or a reference left out of the request is not kept, so a summary-only change is made with fabric/888. The group must exist first (fabric/926). The spec copy defines no rename or move for contexts. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
