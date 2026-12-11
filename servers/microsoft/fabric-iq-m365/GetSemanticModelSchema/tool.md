Returns a semantic model's tables, columns, measures (with descriptions, types, display folders and format strings) and active relationships. Use it before writing DAX for `ExecuteQuery`; to see which fields a report shows use `GetReportMetadata`. Unlike `microsoft/powerbi` `GetSemanticModelSchema`, which ignores `queries` and always returns the whole schema, it can return only the parts you ask for. Same tool and replies as `microsoft/fabric-iq` `GetSemanticModelSchema`; use that server unless it is unavailable.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"GetSemanticModelSchema","arguments":{"artifactId":"<semantic model id>"}}
```

## Parameters

Required: `artifactId`.

| Parameter | Use it when | Example |
|---|---|---|
| `artifactId` | Always: the semantic model, or a report on it. | `"<semantic model id>"` |
| `queries` | Only some parts: up to 5 JMESPath expressions. | `["schema.Tables[].Name"]` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `schema.Tables[]` with `Columns[]` and `Measures[]` | Use the names in DAX as `'Table'[Column]` and `[Measure]`; read measure `Description` for meaning. |
| `schema.ActiveRelationships[]`: `PK`, `FK`, `UnidirectionalFilter` | Which table filters which. |
| A long reply | A 16-table model came back whole (about 15 KB). For a bigger one read `schema.Tables[].Name` first, then the tables you need with `queries`. |
| `--- Query <n>: <expression> ---` sections | One result per query. |
| `Error.Code: ArtifactNotFound` | Not a semantic model or report, or no access. |
| `Error.Code: InvalidArgument` | Not a GUID: pass the model's GUID. |
