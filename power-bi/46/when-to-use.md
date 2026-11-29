---
plane: PowerBI
spotultra_id: "46"
operation_id: Pipelines_GetPipelineUsersAsAdmin
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

## Use this when

- A tenant admin needs to see who has access to a deployment pipeline they don't personally manage.
- A tenant admin is investigating a deployment pipeline as part of a governance or security review and needs its full access list.
- A tenant admin is auditing pipeline access across the organization, one pipeline at a time, without needing to be added as a member of each one.
- A tenant admin is responding to a request to confirm whether a particular user, group, or service principal has access to a pipeline that belongs to another team.
- A tenant admin is preparing to reassign or clean up access on a pipeline whose owner has left the organization.
