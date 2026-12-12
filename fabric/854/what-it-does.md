---
plane: Fabric
spotultra_id: "854"
operation_id: SectionRoleAssignments_DeleteSectionRoleAssignment
capability: playbooks/playbook/delete-section-role-assignment
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 854 — SectionRoleAssignments_DeleteSectionRoleAssignment

## Operation

DELETE `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes one principal's direct role assignment from a section of a Playbook. The principal is given only by its Microsoft Entra object ID, in the required `principalId` query parameter. `sectionPath` is the complete logical path of the section, starting with the Playbook's display name and made of slash-separated segments.

## What it returns or changes

A successful call returns 200 with no body. Only the assignment made directly on the named section is removed; a role the principal holds on an ancestor section is a separate assignment on that section and is not listed by fabric/868 for this one. Errors include `InvalidSectionPath`, `SectionNotFound` and `SectionRoleAssignmentNotFound` (the principal has no direct assignment on the section).

## Who can call it and at what scope

The change is scoped to one section of one Playbook. The caller must have an effective Curator role on the section. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. One principal per call. The section path must be known; the Playbook's section hierarchy is returned by fabric/899, or one level at a time by fabric/924. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
