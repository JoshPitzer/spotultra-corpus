Runs 1–4 DAX queries against a semantic model and returns the rows. Read-only.

Use it to answer data questions. Learn table, column and measure names first with `GetSemanticModelSchema`. To check DAX without running it, or to run it as a security role, use `microsoft/powerbi-authoring` `dax_query_operations`.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE SUMMARIZECOLUMNS(Sales[Region], \"Total\", [Total Amount])"]}}
```

## Parameters

Required: `artifactId`, `daxQueries`.

| Parameter | Use it when | Example |
|---|---|---|
| `artifactId` | Always: the semantic model, or a report on it. | `"<semantic model id>"` |
| `daxQueries` | Always: the DAX to run. | `["EVALUATE Sales"]` |
| `maxRows` | More or fewer than 250 rows per table. | `1000` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `executionResult.tables[]` with `columns` and `rows` | Done. One reply item per query, one table per `EVALUATE`. Model columns are named `<Table> <Column>`, e.g. `Sales Region`. |
| Item text `Query <n> error: ...` | That query failed; the others still returned. Fix it and run it again alone. |
| `isError: true`, `"Code":"DaxExecutionError"` | The DAX is wrong: the message gives line and column. |
| `calculated table '<name>' which does not hold any data because it needs to be recalculated or refreshed` | The model needs a refresh: tell the person; its owner can refresh it (`powerbi-authoring` `model_operations` `RefreshWithAPI`). |
| Item starting `[DAX query suggestions]` | Optional style notes. The results above are valid. |
| `upstream_http_error`, `http_status: 429`, `Request is blocked by the upstream service until: <time>` | Throttled: wait until that UTC time, then call again. |
