Reads Power BI semantic models and reports to answer data questions: resolves IDs and links, finds exact stored values, returns model schema and report layout, runs DAX. No `context`. Read-only.

Use it rather than `microsoft/powerbi` for reads: the same DAX results, plus `ValueSearch`, `ResolveFabricItem`, `queries` for partial replies, and item citations. Only `microsoft/powerbi` has `GenerateQuery`. `microsoft/powerbi-authoring` changes models. `microsoft/fabric-iq-m365` is the same service: use this one unless it is unavailable.

## Tools

| Tool | Use it to |
|---|---|
| `ResolveFabricItem` | Tell whether an ID or Power BI link is a model or a report, and get its workspace. |
| `DiscoverArtifacts` | Search models and reports by name (found nothing in tests: use `search_catalog`). |
| `GetSemanticModelSchema` | See tables, columns, measures and relationships before writing DAX. |
| `GetReportMetadata` | See a report's pages, visuals, fields and filters. |
| `ValueSearch` | Find the exact stored value, column and table for words the person used. |
| `ExecuteQuery` | Run DAX and get the rows. |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/fabric-iq","tool":"<tool name>"}`.

- `ValueSearch`: `artifactId`, `searchTerms`, `scope`
- `ResolveFabricItem`: `fabricItemId`
- `DiscoverArtifacts`: `searchQuery`, `artifactTypes`, `maxResults`
- `GetReportMetadata`: `reportObjectId`, `queries`
- `ExecuteQuery`: `artifactId`, `daxQueries`, `maxRows`
- `GetSemanticModelSchema`: `artifactId`, `queries`

## Across tools

- Order: `GetSemanticModelSchema`, then `ValueSearch` for filter values, then `ExecuteQuery`.
- IDs: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` (or `'Report'`) gives `value[].id`.
- Always give `ValueSearch` a `scope`: without one it found nothing in tests.
- `queries` (up to 5 JMESPath expressions) on `GetSemanticModelSchema` and `GetReportMetadata` returns only those parts of a large reply.
- Errors come back as tool results with `Error.Code` (e.g. `ArtifactNotFound`, `ArtifactIsNotReport`).
