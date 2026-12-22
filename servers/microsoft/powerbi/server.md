Reads Power BI semantic models and reports: runs DAX, returns a model's schema or a report's layout, and writes DAX from a question with Copilot. No `context`: tools take the model or report ID. Read-only.

`spotultra_query` with `"language":"dax"` runs a query on a semantic model through this server's `ExecuteQuery`, and keeps the whole result so that more of it can be read without running it again.

Use instead: `microsoft/fabric-iq` for the same reads plus exact-value search and partial replies; `microsoft/powerbi-authoring` to change a model.

Needs the tenant setting "Users can use the Power BI Model Context Protocol server endpoint (preview)", which a Fabric administrator enables; without it every tool is refused. `GenerateQuery` needs the model on a paid capacity (worked on F2; a trial capacity is refused).

## Tools

| Tool | Use it to |
|---|---|
| `GetSemanticModelSchema` | See tables, columns and measures before writing DAX. |
| `GetReportMetadata` | See a report's pages, visuals and the fields they use. |
| `GenerateQuery` | Turn a question into a DAX query (not run). |
| `ExecuteQuery` | Run DAX and get the rows. |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/powerbi","tool":"<tool name>"}`.

- `ExecuteQuery`: `artifactId`, `daxQueries`, `maxRows`
- `GenerateQuery`: `artifactId`, `userInput`, `schemaSelection`, `chatHistory`, `valueSearchResults`
- `GetSemanticModelSchema`: `artifactId`
- `GetReportMetadata`: `reportObjectId`

## Across tools

- Order: `GetSemanticModelSchema`, then DAX written yourself or by `GenerateQuery`, then `ExecuteQuery`.
- IDs: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` (or `'Report'`) gives `value[].id`. No workspace ID is needed.
- Errors arrive as `upstream_protocol_error` with Microsoft's message (e.g. `ArtifactNotFound`).
