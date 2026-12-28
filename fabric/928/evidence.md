---
plane: Fabric
spotultra_id: "928"
operation_id: PipelineRuns_QueryActivityRuns
capability: data-factory/pipeline-activity-runs/query-activity-runs
method: POST
path: /v1/workspaces/{workspaceId}/datapipelines/pipelineruns/{jobInstanceId}/queryactivityruns
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 928 — PipelineRuns_QueryActivityRuns

## Spec source

`tools/sources/authoring/data-factory/actions/pipeline-activity-runs.json` — the operation located by `"x-spotultra-spotultra-id": "928"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/MicrosoftDocs/fabric-docs.git
- Commit: `117562257ca0b91d0b8002314ea1e0288c9b85b9`, committed 2026-08-28
- Location: `docs/data-factory/pipeline-rest-api-capabilities.md` ## Query activity runs
- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-factory/pipeline-rest-api-capabilities.md#query-activity-runs

## Documentation sources

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-factory/pipeline-rest-api-capabilities.md

The section on querying activity runs gives one example: the path, a body with `filters`, `orderBy`, `lastUpdatedAfter` and `lastUpdatedBefore`, and a `200` reply with one entry. It says that the ID in the path is the one the Job Scheduler API creates and uses. It does not say which members of the body are required, how a long list continues, which errors come, or which permissions are needed. Microsoft's API specifications do not hold this request.

## Service behaviour

Tested on 2026-12-28 (UTC) in a development tenant with a signed-in user, on 20 existing runs of data pipelines.

| Subject | Result |
| --- | --- |
| Reply | An object with `value` and `continuationToken`. The page shows a bare list |
| Entry | It has `pipelineId`, which the page does not show, and none of the page's `pipelineName`, `linkedServiceName` and `id` |
| Upper time limit | Three bodies without it, the empty body among them, gave an empty list with `200`, for two runs that had entries with it. The contract therefore requires it |
| Time limits | Both are compared with the end of an entry that has ended: with a limit inside a run, a loop that had started before it and ended after it was left out by the upper limit and kept by the lower one. An upper limit before the run gave an empty list. One a year ahead, and one in 2030, gave every entry |
| Conditions | `Equals`, `NotEquals`, `In` and `NotIn` worked on the status, and `Equals` also on the type. Two conditions both had to hold. Without a list of conditions, with an empty one and with null, every entry came. An unknown name was refused with the list of allowed names, which are the six in the contract, and an unknown comparison without a list. Fabric refused a filter without its `operand`, `operator` or `values` |
| Order | The four names in the contract and both directions were accepted. An unknown name was refused with the list of allowed names. Fabric refused an order without its `orderBy` or `order` |
| Body | No body, a text that is not a time, and text that is not JSON were refused with 400 `DiBadWebRequest`. An unknown member was ignored |
| Paging | The token was null in every reply, the longest of 32 entries. An invented token in the body was refused as invalid |
| Run not found | An ID that no run has, and text that is not an ID, gave an empty list with `200`. An unknown workspace gave 404 `EntityNotFound` |
| Run of another item | The run of a notebook gave an empty list with `200`. So did completed and failed runs of a copy job, by job instance ID and by root activity ID, while a pipeline run read as a control gave its entries |
| Refused run | A run that Fabric refused at its start had no entries |
| Activity that did not start | Not in the list. A failed run of a pipeline with five activities gave four entries: the fifth never started |
| Statuses seen | `Succeeded`, `Failed`, `Cancelled`, `TimedOut`, `Inactive` |
| Failed activity | `error` had a code, a message and the failure type `UserError`. A container whose inner activity failed had `ActionFailed`. A notebook stopped by its time limit had an empty code and message |
| Retried activity | Three attempts gave three entries, each with its own `activityRunId` |
| Loop | The entries of one pass shared an `iterationHash`. Outside a loop it was empty |
| Called pipeline | The entry of `ExecutePipeline` gave the called run's ID, and reading that ID gave its activities. fabric/367 did not list that run. The planner refused its ID, because fabric/205 does not list it either; a direct call took it |
| `input` | It held the settings of the activity, with a value where the pipeline has an expression |
| Null | `output`, `executionDetails`, `integrationRuntimeNames` and `continuationToken` |

## Decisions

- **Left out of the reply's members.** `retryAttempt` was null in every entry, on the page and in the test, so its type is not known. `error.details` was an empty text or an empty list, so it has no one type.
- **Members of `output`.** They differ by the type of the activity. The contract names seven that the runs returned and a client asks for: the run that `ExecutePipeline` started, and the counts of `Copy`, `Delete` and `Script`. There are others.
- **`jobInstanceId`.** The page calls it the job ID. The contract uses the name the job operations use for the same ID.
- **`either`.** Neither the page nor the test says whether a service principal can call this. The value is the one that excludes nobody.
- **`operator`.** The contract offers the four comparisons that worked and takes others, because the refusal of an unknown one names none.
- **`recoveryStatus`, `executionDetails` and `integrationRuntimeNames`.** The page does not say what they mean, so the spec copy does not either.
- **Where the run ID comes from.** The value source takes the pipeline's own run list, fabric/205, so that the run of another item is not offered. A plan therefore needs the pipeline as well and finds the run in that list. For one pipeline the list answered 404 while fabric/367 listed its runs. Then, and for a run that the list does not hold, the ID goes into a direct call of this operation.

## Unresolved

- **The next page.** No run was long enough. That the token goes into the body rests on the refusal of an invented one, and whether the rest of the body must be sent again is not known.
- **A run in progress.** What an entry holds before its activity ends was not seen.
- **Older runs.** All runs were of the last few hours. How long Fabric keeps the entries, and what leaving out the lower time limit does for an old run, is not known.
- **Delegated scopes, workspace role and service principals.** Microsoft's page names none, and only one user was tried.
