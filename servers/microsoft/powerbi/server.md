Reads Power BI semantic models and reports: runs DAX, returns a model's schema or a report's layout, and writes DAX from a question with Copilot. No `context`: tools take the model or report ID. Read-only.

Use instead: `microsoft/fabric-iq` for the same reads plus exact-value search and partial replies; `microsoft/powerbi-authoring` to change a model.

Needs the tenant setting "Users can use the Power BI Model Context Protocol server endpoint (preview)", which a Fabric administrator enables; without it every tool is refused. `GenerateQuery` needs the model on a paid capacity (worked on F2; a trial capacity is refused).

## Tools

| Tool | Use it to |
|---|---|
| `GetSemanticModelSchema` | See tables, columns and measures before writing DAX. |
| `GetReportMetadata` | See a report's pages, visuals and the fields they use. |
| `GenerateQuery` | Turn a question into a DAX query (not run). |
| `ExecuteQuery` | Run DAX and get the rows. |

## Across tools

- Order: `GetSemanticModelSchema`, then DAX written yourself or by `GenerateQuery`, then `ExecuteQuery`.
- IDs: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` (or `'Report'`) gives `value[].id`. No workspace ID is needed.
- Errors arrive as `upstream_protocol_error` with Microsoft's message (e.g. `ArtifactNotFound`).
