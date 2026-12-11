The question or code request, 3–10000 characters. Name the scope, filters, time range and output wanted.

```json
{"mode":"call","server_id":"microsoft/ontology","tool":"ask_ontology","arguments":{"request":"Which stores are high-revenue stores? Return their names and revenue."},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
{"mode":"call","server_id":"microsoft/ontology","tool":"ask_ontology","arguments":{"request":"queryLanguage: KQL. Execution target: Ontology. Write a runnable query that returns total store revenue per region name."},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
{"mode":"call","server_id":"microsoft/ontology","tool":"ask_ontology","arguments":{"request":"Region of the store with StoreId 101, and that region's total revenue."},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
```

- One task per call; split multi-part questions and combine the answers.
- Each call stands alone: put entity names or IDs from earlier answers into the next `request`.
- For code, say "write a runnable query" with `queryLanguage` and the execution target; naming only a language can return the data instead of code.
- Use entity and property names from `list_ontology_entities` where you can.

Error `arguments_invalid` "must NOT have fewer than 3 characters": nothing was sent.
