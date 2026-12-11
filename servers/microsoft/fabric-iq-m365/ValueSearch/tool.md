Finds the table, column and exact stored value for words the person used (names, categories, codes), so DAX filters match the model's spelling and casing. Use it before `ExecuteQuery` when a question filters on a value; `GetSemanticModelSchema` gives the tables and columns for `scope`. Same tool and replies as `microsoft/fabric-iq` `ValueSearch`; use that server unless it is unavailable.

Always pass `scope`: searches without it returned no matches on every model tested.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<semantic model id>","searchTerms":["east"],"scope":[{"tableName":"Sales"}]}}
```

## Parameters

Required: `artifactId`, `searchTerms`.

| Parameter | Use it when | Example |
|---|---|---|
| `artifactId` | Always: the semantic model, or a report on it. | `"<semantic model id>"` |
| `searchTerms` | Always: 1–20 values as the person wrote them. | `["east","contoso"]` |
| `scope` | Always in practice: the tables or columns to search. | `[{"tableName":"Sales","columnNames":["Region"]}]` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Results.<term>[]` with `Table`, `Column`, `Value`, `Score` | Filter on `'<Table>'[<Column>] = "<Value>"` in `ExecuteQuery`. `Score` 1 is exact; with several matches pick by score and the question. |
| `Results.<term>: []` | No match in that scope: widen `scope` or ask the person. |
| `Results: null`, or every list empty, with `DiagnosticMessages` `Code: 1` | The search ran without `scope` and failed: call again with `scope`. |
| `Error.Code: ArtifactNotFound` | Wrong ID or no access. |
| `Error.Code: InvalidArgument` | Fix the parameter the `Answer` names; `Tool invoked with invalid arguments.` means `searchTerms` or `scope`. |
