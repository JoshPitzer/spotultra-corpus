JMESPath expressions, up to 5, over the full model schema. The reply has one section per expression instead of the whole schema.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"GetSemanticModelSchema","arguments":{"artifactId":"<semantic model id>","queries":["schema.Tables[].Name"]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"GetSemanticModelSchema","arguments":{"artifactId":"<semantic model id>","queries":["schema.Tables[?Name=='Sales'].Measures[] | [0]","schema.Tables[?Name=='Sales'].Columns[].Name"]}}
```

- Top-level keys: `schema` (`Tables`, `ActiveRelationships`) and `semanticModel`.
- Works on the first call; no earlier call without `queries` is needed.
- Omitted or `[]`: the whole schema.
- Model topics, when a model has them: `schema.Topics[?Id == '<topic id>'] | [0].Body` (Microsoft's example; no tested model had topics, `schema.Topics` was `null`).
- A path that matches nothing returns `null`.
- A syntax error comes back in its section, the other queries still run: "Query evaluation failed. Error(1, 7): syntax, near ''."
- More than 5: the reply is only "Too many queries. Maximum is 5 per call, got 6."
