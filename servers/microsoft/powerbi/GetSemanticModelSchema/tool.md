Returns a semantic model's tables with their columns and measures (name and type only), and the model's name and URL; per Microsoft also the author's custom instructions and verified answers. Read-only.

Call it before writing DAX for `ExecuteQuery` or `GenerateQuery`. For how a report uses the model (pages, visuals, filters) use `GetReportMetadata`. For DAX expressions and other definitions use `microsoft/powerbi-authoring`.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GetSemanticModelSchema","arguments":{"artifactId":"<semantic model id>"}}
```

## Parameters

Required: `artifactId`.

| Parameter | Use it when | Example |
|---|---|---|
| `artifactId` | Always: the semantic model, or a report on it. | `"<semantic model id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `schema.Tables[]` with `Name`, `Columns[]`, `Measures[]` | Use these names in DAX: `Sales[Region]`, `[Total Amount]`. |
| `schema.CalculationGroups[]` | Calculation groups (name and column); present when the model has any. |
| `semanticModel.ArtifactId` | The model's ID, also when you passed a report ID. |
| `error-code: ArtifactNotFound` | Wrong ID or no access: find the ID (e.g. `microsoft/fabric-core` `list_items`). |
