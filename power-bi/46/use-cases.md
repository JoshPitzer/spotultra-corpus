---
plane: PowerBI
spotultra_id: "46"
operation_id: Pipelines_GetPipelineUsersAsAdmin
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

## 1. Auditing access on a pipeline the admin doesn't own

A tenant admin is running a periodic access review and needs to see who has access to a deployment pipeline that belongs to another team, without needing to be added to it first. Listing the pipeline's users as an admin returns the full access list for that pipeline directly.

## 2. Investigating access after a security concern

A tenant admin is looking into a reported issue involving a specific deployment pipeline and needs to confirm exactly which users, groups, and service principals currently have access to it. The admin API returns that pipeline's access list regardless of the admin's own membership on it.

## 3. Cleaning up access after an owner leaves the organization

A deployment pipeline's original owner has left the organization, and a tenant admin needs to see who else still has access before reassigning or cleaning it up. Listing the pipeline's users as an admin surfaces every remaining principal on the pipeline.
