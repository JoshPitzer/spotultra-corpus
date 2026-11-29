---
plane: PowerBI
spotultra_id: "45"
operation_id: Pipelines_GetPipelinesAsAdmin
capability: deployment-lifecycle/deployment-pipelines/list-as-admin
method: GET
path: /v1.0/myorg/admin/pipelines
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 45 — Pipelines_GetPipelinesAsAdmin

## 1. Tenant-wide governance review

A Fabric administrator wants a complete inventory of every deployment pipeline in the organization, including pipelines set up by other teams they don't personally have access to. Calling this operation returns the full tenant-wide list for their review.

## 2. Finding orphaned pipelines to clean up

An administrator suspects some deployment pipelines no longer have anyone assigned to manage them. Using the `$filter` for orphaned pipelines together with `$expand=users`, they identify pipelines with no users assigned so they can be reassigned or removed.

## 3. Auditing pipeline access across the organization

A governance team needs to know which users and service principals have administrator access to which deployment pipelines organization-wide, as part of a periodic access review. Expanding `users` on this operation surfaces each pipeline's assigned identities and their access rights.
