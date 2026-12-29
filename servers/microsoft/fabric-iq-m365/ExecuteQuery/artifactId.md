The semantic model to query, by GUID. A report's GUID queries the model behind it.

```json
{"server_id":"microsoft/fabric-iq-m365","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE SUMMARIZECOLUMNS('Sales'[Region], \"Total\", [Total Amount])"]}}
{"server_id":"microsoft/fabric-iq-m365","tool":"ExecuteQuery","arguments":{"artifactId":"<report id>","daxQueries":["EVALUATE SUMMARIZECOLUMNS('Sales'[Region], \"Total\", [Total Amount])"]}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` gives the `id` of the semantic model; its workspace is `hierarchy.workspace.id`.
- GUID only.
- Error `InvalidArgument`: "The 'ArtifactId' parameter must be a valid non-empty GUID. Received: '<value>'."
- Error `ArtifactNotFound` (also for a Lakehouse or other non-Power BI item): "Power BI couldn't find the artifact. It may have been moved, deleted, or you may not have access."
