The semantic model to search, by GUID. A report's GUID searches the model behind it.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<semantic model id>","searchTerms":["east"],"scope":[{"tableName":"Sales"}]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<report id>","searchTerms":["east"],"scope":[{"tableName":"Sales"}]}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` gives the semantic model as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- GUID only.
- Error `InvalidArgument`: "The 'ArtifactId' parameter must be a valid non-empty GUID. Received: '<value>'."
- Error `ArtifactNotFound`: "Power BI couldn't find the artifact. It may have been moved, deleted, or you may not have access."
