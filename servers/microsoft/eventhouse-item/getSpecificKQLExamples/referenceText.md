What to rank results by: the person's request in your words, keywords, or KQL operator and function names. Call again with other wording for more coverage.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"getSpecificKQLExamples","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"referenceText":"sales by region"}}
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"getSpecificKQLExamples","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"referenceText":"arg_max latest row per key"}}
```

- Required: `arguments_invalid` `must have required property 'referenceText'` without it.
