Data values from the question already mapped to the column that holds them, so the DAX filters exactly. Up to 100 entries.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GenerateQuery","arguments":{"artifactId":"<semantic model id>","userInput":"Total amount for East","valueSearchResults":[{"value":"East","table":"Sales","column":"Region"}]}}
```

- Each entry needs `value`, `table` and `column`.
- Confirm a value exists first, e.g. `ExecuteQuery` with `EVALUATE VALUES(Sales[Region])`.
