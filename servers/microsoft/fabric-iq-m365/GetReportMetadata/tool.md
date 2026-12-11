Returns a report's pages, its visuals with the columns, measures, filters and sorts each one uses, text boxes, and its workspace and semantic model. Use it to see how a report frames the data before writing DAX; for the model's full tables and measures use `GetSemanticModelSchema`. Unlike `microsoft/powerbi` `GetReportMetadata`, which ignores `queries` and always returns the whole report, it can return only the parts you ask for. Same tool and replies as `microsoft/fabric-iq` `GetReportMetadata`; use that server unless it is unavailable.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"GetReportMetadata","arguments":{"reportObjectId":"<report id>"}}
```

## Parameters

Required: `reportObjectId`.

| Parameter | Use it when | Example |
|---|---|---|
| `reportObjectId` | Always: the report GUID. | `"<report id>"` |
| `queries` | Only some parts: up to 5 JMESPath expressions. | `["ReportMetadata.Pages[].Title"]` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `SemanticModel.Id` | The model to pass as `artifactId` to `ExecuteQuery`, `GetSemanticModelSchema` or `ValueSearch`. |
| `Pages[].Visuals[].Projections` | `Columns` and `Measures` as `'Table'[Name]`: reuse them in DAX. |
| `Visuals[].Filters[].Field` | The visual's filter, e.g. `'_Measures'[Net Billings] > 0L`: apply it in DAX to match the visual. |
| A long reply | A 13-page report came back whole (about 40 KB). Next time read `ReportMetadata.Pages[].Title` first, then one page with `queries`. |
| `--- Query <n>: <expression> ---` sections | One result per query. |
| `Error.Code: ArtifactIsNotReport` | The ID is a semantic model: use `GetSemanticModelSchema`. |
| `Error.Code: ArtifactNotFound` | Wrong ID or no access. |
| `Error.Code: InvalidArgument` | Not a GUID: pass the report GUID, not its URL. |
