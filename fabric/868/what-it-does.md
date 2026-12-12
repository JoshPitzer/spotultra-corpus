---
plane: Fabric
spotultra_id: "868"
operation_id: SectionRoleAssignments_ListSectionRoleAssignments
capability: playbooks/playbook/list-section-role-assignments
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 868 — SectionRoleAssignments_ListSectionRoleAssignments

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the role assignments made directly on one section of a Playbook. Access a principal has through an ancestor section is not returned. `sectionPath` is the complete logical path of the section, starting with the Playbook's display name and made of slash-separated segments.

## What it returns or changes

Returns 200 with a `value` array of assignments in no guaranteed order. Each has `principal`, with its `id` and `type` (the `displayName` is not returned), and `role`, either `User` (access without curation rights) or `Curator` (access plus the ability to configure the section and its descendants). The response type allows `continuationToken` and `continuationUri`, but the spec copy says pagination is not active, so they are omitted. Errors include `InvalidSectionPath` and `SectionNotFound`.

## Who can call it and at what scope

The read is scoped to one section of one Playbook. The caller must have an effective User or Curator role on the section. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Direct assignments only; principals are returned by ID and type, without names. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
