---
plane: PowerBI
spotultra_id: "45"
operation_id: Pipelines_GetPipelinesAsAdmin
capability: deployment-lifecycle/deployment-pipelines/list-as-admin
method: GET
path: /v1.0/myorg/admin/pipelines
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 45 — Pipelines_GetPipelinesAsAdmin

## Use this when

- You're a Fabric or Power BI administrator and need to see every deployment pipeline across the whole organization, not just your own.
- You want to audit deployment pipelines tenant-wide, including ones you personally don't have access to.
- You need to find orphaned deployment pipelines — ones with no users assigned — so they can be cleaned up or reassigned.
- You want to see which users have access to which deployment pipelines across the organization by expanding pipeline users.
- You're reviewing the stage setup of deployment pipelines organization-wide by expanding pipeline stages.
- You're building a governance report on deployment pipeline usage across the tenant.
