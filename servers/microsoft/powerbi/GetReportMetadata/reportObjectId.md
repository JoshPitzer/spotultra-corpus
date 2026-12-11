The report's ID (GUID).

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GetReportMetadata","arguments":{"reportObjectId":"<report id>"}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Report'"}` gives the report as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- A report ID only; no workspace ID is needed.

Errors (`upstream_protocol_error`):
- Not a GUID: `The 'ReportId' parameter must be a valid non-empty GUID. Received: '<value>'`.
- A semantic model ID: `ArtifactIsNotReport`, `The id passed to GetReportMetadata is a semantic model, not a report. Pass a report id, or use GetSemanticModelSchema for semantic models.`
- Unknown ID: `ArtifactNotFound`, `Power BI couldn't find the artifact. It may have been moved, deleted, or you may not have access.`
