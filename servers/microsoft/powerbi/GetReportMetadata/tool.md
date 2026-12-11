Returns a report's workspace, semantic model (ID and name), pages, and each visual's type, position and fields (`Projections`); per Microsoft also filters, and `PromptInstructions` (null when none). Read-only.

Use it to see which fields and filters a report uses before writing DAX; query its model with `ExecuteQuery`. For the model's full table, column and measure list use `GetSemanticModelSchema`.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GetReportMetadata","arguments":{"reportObjectId":"<report id>"}}
```

## Parameters

Required: `reportObjectId`.

| Parameter | Use it when | Example |
|---|---|---|
| `reportObjectId` | Always: the report. | `"<report id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `SemanticModel.Id` | Pass it as `artifactId` to `ExecuteQuery` or `GetSemanticModelSchema`. |
| `ReportMetadata.Pages[].Visuals[].Projections` | The fields each visual shows, e.g. `'Sales'[Region]`, `'Sales'[Total Amount]`. |
| `error-code: ArtifactIsNotReport` | The ID is a semantic model: use `GetSemanticModelSchema`. |
| `error-code: ArtifactNotFound` | Wrong ID or no access. |
