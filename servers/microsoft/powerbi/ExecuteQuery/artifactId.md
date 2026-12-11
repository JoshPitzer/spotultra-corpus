The ID (GUID) of the semantic model to query, or of a report: then its semantic model is queried.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE Sales"]}}
{"mode":"call","server_id":"microsoft/powerbi","tool":"ExecuteQuery","arguments":{"artifactId":"<report id>","daxQueries":["EVALUATE Sales"]}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` gives the semantic model as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- IDs only; names are refused. No workspace ID is needed.

Errors (`upstream_protocol_error`):
- `The 'ArtifactId' parameter must be a valid non-empty GUID. Received: '<value>'` (also for the all-zero GUID).
- `ArtifactNotFound`: `Power BI couldn't find the artifact. It may have been moved, deleted, or you may not have access.`
