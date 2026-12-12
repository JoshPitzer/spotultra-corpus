---
plane: Fabric
spotultra_id: "888"
operation_id: Contexts_UpdateContext
capability: playbooks/playbook/update-context
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 888 — Contexts_UpdateContext

## Operation

PATCH `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Replaces the summary of one context stored in a Playbook section. The context's uploaded content or external reference is unchanged. `path` is the complete, case-sensitive logical path to the context, starting with the Playbook's display name and naming the section, context root, group and context; the required `resource` query parameter must be `context`.

## What it returns or changes

The body carries the required `summary`, which must not be empty or only whitespace and can be at most 2,048 bytes in UTF-8. Returns 200 with the stored context: `summary`, and for a reference context `reference` (`sourceType`, `itemType`, `locator` and its `identifiers`). The schema's `content` member appears only when content was requested for an uploaded-content context, and this operation takes no option to request it. Errors include `InvalidRequest`, `InvalidSectionPath`, `InvalidContextSummary`, `SectionNotFound` and `ContextNotFound`.

## Who can call it and at what scope

The change is scoped to one context in one Playbook. The caller must have an effective Curator role on the owning section or an ancestor. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Only the summary changes. Adding or removing a context, or changing its content or reference, needs other Playbook section operations, which are not in this corpus. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
