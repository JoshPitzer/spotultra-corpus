---
plane: Fabric
spotultra_id: "887"
operation_id: SectionRoleAssignments_UpdateSectionRoleAssignment
capability: playbooks/playbook/update-section-role-assignment
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 887 — SectionRoleAssignments_UpdateSectionRoleAssignment

## Operation

PATCH `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Changes the role of a principal that already has a direct role assignment on a Playbook section, between `User` and `Curator`. The principal is given only by its Microsoft Entra object ID, in the required `principalId` query parameter. `sectionPath` is the complete logical path of the section, starting with the Playbook's display name and made of slash-separated segments.

## What it returns or changes

The body carries the required `role`. Returns 200 with the assignment: `principal` (its `id` and `type`) and the new `role`. Errors include `InvalidSectionPath`, `InvalidRole`, `SectionNotFound` and `SectionRoleAssignmentNotFound` (the principal has no direct assignment on the section).

## Who can call it and at what scope

The change is scoped to one section of one Playbook. The caller must have an effective Curator role on the section. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Only an existing direct assignment can be changed; a new one is added with fabric/900. One principal per call. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
