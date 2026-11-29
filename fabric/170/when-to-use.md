---
plane: Fabric
spotultra_id: "170"
operation_id: Items_GetCopyJob
capability: data-factory/copy-job/get
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 170 — Items_GetCopyJob

## Use this when

- You need to check the current display name, description, or folder location of a specific copy job.
- You want to confirm a copy job's sensitivity label before sharing or reporting on it.
- You need to find out which identity (user, service principal, or group) a copy job runs under by default.
- You want to verify that a copy job still exists in a workspace before acting on it.
- You're pulling a copy job's applied tags for an inventory or audit report.
- You need to confirm which workspace a particular copy job belongs to.
- You're refreshing a single copy job's metadata in a dashboard or automation step, given its ID.
