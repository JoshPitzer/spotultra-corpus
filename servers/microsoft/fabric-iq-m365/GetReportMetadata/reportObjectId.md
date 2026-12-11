The report's GUID: in a report URL, the segment after `/reports/`.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"GetReportMetadata","arguments":{"reportObjectId":"<report id>"}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Report'"}` gives the report as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- GUID only: a URL is refused.
- Error `InvalidArgument`: "The 'ReportId' parameter must be a valid non-empty GUID. Received: '<value>'."
- Error `ArtifactIsNotReport`: "The id passed to GetReportMetadata is a semantic model, not a report. Pass a report id, or use GetSemanticModelSchema for semantic models."
- Error `ArtifactNotFound`: "Power BI couldn't find the artifact. It may have been moved, deleted, or you may not have access."
