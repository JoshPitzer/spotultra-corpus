---
plane: Fabric
spotultra_id: "595"
operation_id: LivySessions_ListLivySessions
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 595 — LivySessions_ListLivySessions

## Commonly confused with

### Fabric 596 — LivySessions_List_Livy_Sessions_(beta)

This sibling is the same workspace-wide listing endpoint invoked with `beta=true`; it returns the identical `LivySessions` response schema but additionally accepts optional `submittedDateTime`, `endDateTime`, `submitter.Id`, and `state` filter query parameters that this operation does not document. It is a Beta release, provided for evaluation and development purposes only, not recommended for production use.

Choose Fabric 596 when: the caller needs to filter the workspace's Livy sessions by submitted time, end time, submitting user, or state, or is otherwise using the beta contract.
Choose this operation when: an unfiltered, stable listing of all workspace Livy sessions is wanted, with no beta dependency.
