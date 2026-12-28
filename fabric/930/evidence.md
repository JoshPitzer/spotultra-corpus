---
plane: Fabric
spotultra_id: "930"
operation_id: LivySessions_GetSparkJobDefinitionDriverLog
capability: spark/spark-job-definition-livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 930 — LivySessions_GetSparkJobDefinitionDriverLog

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition-livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "930"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/MicrosoftDocs/fabric-docs.git
- Commit: `117562257ca0b91d0b8002314ea1e0288c9b85b9`, committed 2026-08-28
- Location: `docs/data-engineering/driver-log.md` ## Get driver log content
- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/driver-log.md#get-driver-log-content

## Documentation sources

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/driver-log.md

The page describes one request for notebooks, Spark job definitions and lakehouses alike; this operation is the one for a Spark job definition. It names the parameters, the permission, the delegated scopes and the supported identities. Its interface lines write `applications` in the path and most of its samples `application`; the first form is the one tested. It does not say what the two files hold, which errors come, or how long logs are kept. Microsoft's API specifications do not hold this request.

## Service behaviour

Tested on 2026-12-28 (UTC) in a development tenant with a signed-in user, on existing runs. The first seven rows were seen on sessions of the three item types taken together, not each of them on every type.

| Subject | Result |
| --- | --- |
| Media type | `application/octet-stream` for both files. The text begins with seven lines about the container and the length of the log |
| Length | `stdout` had 6 to 28 KB. `stderr` had 0.4 to 1.3 MB |
| Size | Without `size`, with or without `isDownload`, a log of 1.26 MB came back with its first 1,048,576 bytes only and only the `LogLength` in its header, the full length, shows that the end is missing. With `size` 1073741824 it came whole. The page says that a download is whole by default. The contract therefore sends `size`, with the two members the page names for it |
| Offset | It had no effect, as the page says for an application that has ended |
| File name | Without it: 400, `fileName is required`. Another name: 404, `unknown file` |
| Application ID | One that does not exist: 404, `unknown app` |
| Age | A log was still there 22 hours after its run. How long Fabric keeps logs is not known |
| Failed sessions with a log | Six of Python jobs, all with the cause; three were attempts of runs that a later attempt completed: `stdout` held the traceback with the text the script raised, and `stderr` the same |
| Failed sessions without a log | Three: 404, `unknown app`, for both files, although the session has a `sparkApplicationId`. One had the code `Spark_Ambiguous_NonJvmUserApp_FailedContainerLaunch`, one `Spark_User_AutoClassification_AttemptDiagnostics` for a main class that does not exist, and one was the first of up to three attempts, whose run gave no `failureReason`. The Livy log of the second did not name the cause either |
| Retried run | It has one session for each attempt, all with the `jobInstanceId` of the run and each with its own `livyId`, `sparkApplicationId`, `state` and `attemptNumber`. The latest attempt came first in the list. In four such runs it had succeeded and the earlier ones had failed |
| Run without an application | A run that Fabric refused for its file path has a session without `sparkApplicationId`. Its `failureReason` gives the cause |

## Decisions

- **Left out:** the attempt, because without it the last one is read; the container; the metadata of a log; and the rolling logs, which were not needed for any run that had a log.
- **`fileName`.** The page does not name the files. `stdout` and `stderr` are the two that were read.

## Unresolved

- **Service principals.** Only a signed-in user was tried. The page says that they are supported.
- **A run in progress, Scala, Java and R.** No failed run with a log was found for them, so it is not known which file holds their error.
