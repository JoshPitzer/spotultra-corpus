---
plane: Fabric
spotultra_id: "889"
operation_id: UserPreference_UpdateUserPreference
capability: playbooks/playbook/update-user-preference
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 889 — UserPreference_UpdateUserPreference

## Commonly confused with

### Fabric 874 — UserPreference_GetUserPreference

fabric/874 only reads the caller's resolved preference and lock state; this operation changes it.

Choose Fabric 874 when: you only need to read the preference.

### Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

fabric/900 gives a principal a role on a section, which decides what it may see; this operation sets the caller's own preference and needs such a role already.

Choose Fabric 900 when: the principal has no section role yet.

### Fabric 892 — MicrosoftIQ_Retrieve

fabric/892 queries Microsoft IQ context; this operation decides whether one Playbook takes part in the caller's agent-query context.

Choose Fabric 892 when: you want to run a query.
