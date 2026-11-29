---
plane: Fabric
spotultra_id: "596"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 596 — LivySessions_List_Livy_Sessions_(beta)

## Commonly confused with

### Fabric 595 — LivySessions_ListLivySessions

This sibling is the same workspace-wide listing endpoint without the `beta=true` query parameter; it returns the identical `LivySessions` response schema but does not document the `submittedDateTime`, `endDateTime`, `submitter.Id`, or `state` filter query parameters that this beta operation supports. It is the stable, non-beta version.

Choose Fabric 595 when: an unfiltered, stable listing of all workspace Livy sessions is wanted, with no beta dependency.
Choose this operation when: the caller needs to filter the workspace's Livy sessions by submitted time, end time, submitting user, or state.
