---
plane: Fabric
spotultra_id: "610"
operation_id: BackgroundJobs_RunOnDemandSparkJobDefinition
capability: fabric-jobs/background-jobs/run-spark-job-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: `executionData` holds for this run only. `additionalLibraryUris` replaces the job's list, so name every library the run needs; the job's own are at abfss://<workspace ID>@onelake.dfs.fabric.microsoft.com/<job ID>/Libs/<file>. `executableFile` takes an abfss:// path, not a name. `commandLineArguments` is split at every space, quotes or not, so a value cannot hold a space. Why a run failed is in its driver log: fabric/930.
---

# Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an on-demand run of a Spark job definition item in a Fabric workspace. Given the workspace and the Spark job definition's ID, it launches the item's Spark job immediately, outside of any schedule, and returns before the run finishes.

By default no request body is required, and the run uses the Spark job definition's own saved settings. A caller can optionally send an `executionData` object in the request body to override those defaults for this run only — for example, pointing at a different main executable, changing the main class, passing command-line arguments, replacing the library files, or targeting a different default lakehouse or Spark environment.

## What it returns or changes

On success the API returns `202 Accepted` and does not return the job's result inline — it accepts the request and starts the run asynchronously. The response carries a `Location` header pointing to the job instance resource so the caller can look up the run's status, and a `Retry-After` header (60 seconds in Microsoft's sample) telling the caller the minimum wait before the first status check.

Optional `executionData` fields that change what actually runs: `executableFile` (an abfss path to the main executable, overriding the definition's default), `mainClass` (the main class to invoke; not needed for Python or R executables), `commandLineArguments` (a single space-separated string of arguments), `additionalLibraryUris` (library paths that replace the job's own), `defaultLakehouseId` and `environmentId` (each an item reference by workspace ID and item ID, overriding which lakehouse or Spark environment the run uses).

## Who can call it and at what scope

This operation acts on a single Spark job definition item that the caller identifies by workspace ID and item ID — its effect is scoped to that one item's on-demand run, not tenant-wide. The caller needs the `SparkJobDefinition.Execute.All` or `Item.Execute.All` delegated scope. Both users and service principals or managed identities are supported for this operation.

## Limitations

The service enforces a rate limit on run requests; exceeding it returns `429 Too Many Requests` with a `Retry-After` header. Documented error conditions include insufficient permissions, an invalid job type, too many on-demand job requests in a short period, and the referenced item not being found. The request path format changed to include the job type as part of the URL; the older query-parameter form is still accepted for backward compatibility. To run at all, the target Spark job definition must already have a main definition file and a default lakehouse context configured.
