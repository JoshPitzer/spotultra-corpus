---
plane: Fabric
spotultra_id: "929"
operation_id: LivySessions_GetNotebookDriverLog
capability: notebook/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 929 — LivySessions_GetNotebookDriverLog

## Spec source

`tools/sources/authoring/notebook/actions/livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "929"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/MicrosoftDocs/fabric-docs.git
- Commit: `117562257ca0b91d0b8002314ea1e0288c9b85b9`, committed 2026-08-28
- Location: `docs/data-engineering/driver-log.md` ## Get driver log content
- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/driver-log.md#get-driver-log-content

## Documentation sources

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/driver-log.md

The page describes one request for notebooks, Spark job definitions and lakehouses alike; this operation is the one for a notebook. It names the parameters, the permission, the delegated scopes and the supported identities. Its interface lines write `applications` in the path and most of its samples `application`; the first form is the one tested. It does not say what the two files hold, which errors come, or how long logs are kept. Microsoft's API specifications do not hold this request.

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
| Failed runs on Spark | Three, all with the cause. Two Python notebooks: `stdout` held the traceback with the line of the cell, which began 27 and 63 lines before its end, and `stderr` repeated the error for one of them. One SQL notebook: only `stderr` held it, in a line that begins with `Error:` |
| Plain Python | Two failed runs and one that succeeded: 404, `unknown app`, for the driver log. For a failed one the Livy, rolling and executor logs and the application itself also gave an error |
| Session and run | The session holds the ID of the run in `jobInstanceId` |

## Decisions

- **Left out:** the attempt, because without it the last one is read; the container; the metadata of a log; and the rolling logs, which were not needed for any run that had a log.
- **`fileName`.** The page does not name the files. `stdout` and `stderr` are the two that were read.

## Unresolved

- **Service principals.** Only a signed-in user was tried. The page says that they are supported.
- **A run in progress, Scala and R.** Not tried.
