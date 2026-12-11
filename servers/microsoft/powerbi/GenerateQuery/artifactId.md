The ID (GUID) of the semantic model to write DAX for, or of a report on it.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GenerateQuery","arguments":{"artifactId":"<semantic model id>","userInput":"Total amount by region"}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` gives the semantic model as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- IDs only; no workspace ID is needed.
- The model's capacity decides whether the tool works: trial capacity gives `AI_Scenarios_SkuNotSupported`.
