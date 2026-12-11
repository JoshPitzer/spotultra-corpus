Runs up to 4 DAX queries against a semantic model and returns the rows. Use it to answer data questions, with names from `GetSemanticModelSchema` and filter values from `ValueSearch`. Same results as `microsoft/powerbi` `ExecuteQuery`; this one also returns `_meta.artifact_citation` (the model's name and link) and reports bad arguments as readable errors. Same tool and replies as `microsoft/fabric-iq` `ExecuteQuery`; use that server unless it is unavailable.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE SUMMARIZECOLUMNS('Sales'[Region], \"Total\", [Total Amount])"]}}
```

## Parameters

Required: `artifactId`, `daxQueries`.

| Parameter | Use it when | Example |
|---|---|---|
| `artifactId` | Always: the semantic model, or a report on it. | `"<semantic model id>"` |
| `daxQueries` | Always: 1–4 DAX queries. | `["EVALUATE ROW(\"Total\", [Total Amount])"]` |
| `maxRows` | More or fewer than 250 rows per query. | `1000` |

## Reply → next call

| Reply shows | Do |
|---|---|
| One entry per query: `executionResult.tables[]` with `columns[]` and `rows[]` | Answer from `rows`. A column name joins table and column: `'Sales'[Region]` → `Sales Region`. |
| As many rows as `maxRows` (default 250) | Assume more rows exist: aggregate, use `TOPN`, or raise `maxRows`. |
| `Query <n> error: DAX query syntax error: ...` | That query failed at `Query (<line>, <column>)`; the others ran. Fix and rerun only it. |
| `[DAX query suggestions]` entry | Optional style notes; the results are unaffected. |
| `Error.Code: ArtifactNotFound` | Not a semantic model or report, or no access. |
| `Error.Code: InvalidArgument` | Fix the parameter the `Answer` names. |
