The question, in plain language, as one self-contained request.

```json
{"mode":"call","server_id":"microsoft/data-agent","tool":"DataAgent_<agent name>","arguments":{"userQuestion":"What is the total amount for each region?"},"context":{"workspaceId":"<workspace id>","itemId":"<data agent id>"}}
{"mode":"call","server_id":"microsoft/data-agent","tool":"DataAgent_<agent name>","arguments":{"userQuestion":"Which region has the lowest total amount?"},"context":{"workspaceId":"<workspace id>","itemId":"<data agent id>"}}
```

- `tool` is the exact name from the server search with the same `context` (see the tool's steps).
- Put everything needed in each question: the agent does not see earlier questions ("my previous question" is not understood).
- Name the measures, columns and filters the person means; the agent picks tables from its data sources.
- Other arguments (e.g. `workspaceId`) are ignored; `context` chooses the agent.
- Error `upstream_protocol_error` `-32600` `User question must be provided.`: the string was empty.
- Gateway error `arguments_invalid` "must have required property 'userQuestion'".
