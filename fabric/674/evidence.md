---
plane: Fabric
spotultra_id: "674"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-databuildtooljob-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 674 — BackgroundJobs_GetExecuteJobInstance

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "674"` on the Fabric plane.

## Documentation sources

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/background-jobs/run-on-demand-execute

Retrieved 2026-08-25 UTC.

202 Accepted means the request was taken and the job is running. Two headers come back with it: `Location` (`string`) holds a URL that addresses this run's job instance, and `Retry-After` (`integer`) sets a delay, counted in seconds, that a client is expected to observe ahead of its first check on the job's status.

The documented tracking template for this Location is `GET /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}`; this operation is that read.

### microsoft/fabric-rest-api-specs, `dataBuildToolJob/examples/RunOnDemandDataBuildToolJobNoBody.json`

The published example for the DataBuildToolJob execute trigger returns:

`"Location": "https://api.fabric.microsoft.com/v1/workspaces/4b218778-e7a5-4d73-8187-f10824047715/dataBuildToolJobs/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7/jobs/execute/instances/f2d65699-dd22-4889-980c-15226deb0e1b"`, `"Retry-After": 60`.

That fixes the host, the exact path template, and the absence of any query member on this route.

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/get-execute-job-instance

The corpus exemplar of the same workload-specific instance-GET class, carried at `fabric/207`. Microsoft's published `DataPipelineExecuteJobInstance` is `allOf: [ItemJobInstance]` with no added member, establishing that a workload-specific execute job instance GET returns the platform item job instance shape unchanged.

### Response contract strength

The response is authored at the item job instance class level: every member comes from Microsoft's `platform.ItemJobInstance`, which Microsoft documents as the job instance resource for an item job, and whose `status` carries `NotStarted`/`InProgress`, `Completed`/`Deduped`, `Failed`/`Cancelled`. `failureReason` is declared as a nullable container, as it is on `fabric/205`, `fabric/207`, `fabric/367`, `fabric/368` and `fabric/514`.

## Unresolved

- **No Microsoft REST reference page for this exact route was located.** Route existence and shape rest on the pinned 202 `Location` example and the documented tracking template; the response is authored at the class strength described above and at no greater strength.
- **The required delegated scopes for this read are unresolved.** The scopes recorded for `fabric/196` are execute scopes for the trigger, not read scopes for this instance GET, and are not carried here.
- **Permissions and tenant restrictions are unresolved.** The Microsoft Entra supported-identity table carried in the source is the DataBuildToolJob background-jobs family table; no identity table published for this exact route was located.
