The tables, columns and measures the answer needs, by name as `GetSemanticModelSchema` shows them.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GenerateQuery","arguments":{"artifactId":"<semantic model id>","userInput":"Total amount by region","schemaSelection":{"tables":[{"name":"Sales","columns":["Region"],"measures":["Total Amount"]}]}}}
```

- `tables` is required inside it; each entry needs `name`, and may list `columns` and `measures` (names without table prefix or brackets).
- Include tables needed for joins and filters too.
