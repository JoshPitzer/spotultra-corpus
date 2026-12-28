---
plane: Fabric
spotultra_id: "225"
operation_id: Items_DiscoverDataflowParameters
capability: dataflows/dataflow-parameters/discover
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Answers only for a dataflow with `parametric` true that has run or had its changes applied (fabric/221) since it was made.
---

# Fabric 225 — Items_DiscoverDataflowParameters

## Operation

GET `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves all parameters defined in a specified dataflow. A dataflow that is parametric exposes named inputs — such as a manufacturer name, a quantity threshold, or a date range — that can be supplied when the dataflow is refreshed or executed, and this operation lists every one of those parameters along with the metadata needed to understand and supply them.

For each parameter, the response reports its name, a human-readable description, whether it is required, its data type, and its current default value — the value the dataflow uses to refresh itself if no override is supplied. Supported parameter types include String, Boolean, Integer, Number, DateTime, DateTimeZone, Date, Time, and Duration, each with its own defined format (for example, dates as `yyyy-MM-dd` and durations as `\Pd\DTH\Hm\Ms\S`).

A dataflow that is not parametric is refused with `DataflowIsNotParametricError`. One whose changes were never applied is refused with `DataflowNeverPublishedError`: run it, or apply its changes (fabric/221), first.

## What it returns or changes

The response is a `DataflowParameters` object whose `value` array lists every parameter, each with `name`, `description`, `isRequired`, `type`, and `defaultValue`. The result can span multiple pages: an optional `continuationToken` query parameter, together with the `continuationToken`/`continuationUri` fields returned in the response, lets a caller retrieve the next page of results when the parameter list is large. This operation reads state only — it changes nothing in the tenant.

## Who can call it and at what scope

Results are scoped to the specific dataflow identified by the `workspaceId` and `dataflowId` in the request — the caller sees only that dataflow's parameters, not a tenant-wide listing. The caller must have read permissions for the dataflow, and the request must carry one of the delegated scopes Dataflow.Read.All, Dataflow.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. The API supports calls made as a user identity as well as calls made by a service principal or a managed identity.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. Results are paginated via a continuation token for dataflows with large parameter sets. A dataflow that is not parametric is refused with `DataflowIsNotParametricError`, not answered with an empty list.
