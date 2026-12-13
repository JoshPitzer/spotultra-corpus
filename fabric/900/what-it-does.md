---
plane: Fabric
spotultra_id: "900"
operation_id: SectionRoleAssignments_AddSectionRoleAssignment
capability: playbooks/playbook/add-section-role-assignment
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

## Operation

POST `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Grants one principal a direct `User` or `Curator` role on a section of a Playbook. The principal is given only by its Microsoft Entra object ID and its `type`. `sectionPath` is the complete logical path of the section, starting with the Playbook's display name and made of slash-separated segments.

## What it returns or changes

The body needs `principal` (with `id` and `type`) and `role`. `User` gives access to the section without curation rights; `Curator` gives access and the ability to configure the section and its descendants. The spec copy names `User`, `Group` and `ServicePrincipal` as the supported principal types, and its description includes managed identities. Returns 201 with the new assignment (`principal` `id` and `type`, and `role`). Errors include `InvalidSectionPath`, `InvalidRole`, `PrincipalNotFound`, `PrincipalTypeMismatch` and `SectionRoleAssignmentAlreadyExists`.

## Who can call it and at what scope

The change is scoped to one section of one Playbook. The caller must have an effective Curator role on the section. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. One principal per call. A principal that already has a direct assignment on the section is changed with fabric/887, not added again. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
