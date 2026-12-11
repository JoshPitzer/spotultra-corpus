Earlier turns, so a follow-up question builds on DAX generated before.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GenerateQuery","arguments":{"artifactId":"<semantic model id>","userInput":"Only for East","chatHistory":[{"role":"User","content":"Total amount by region"},{"role":"Assistant","content":"EVALUATE SUMMARIZECOLUMNS(Sales[Region], \"Total\", [Total Amount])"}]}}
```

- Each entry needs `role` and `content`. `role` is capitalized: `User` (questions) or `Assistant` (the DAX returned); also allowed `System`, `Tool`, `Developer`.

Error: lowercase `"user"` gives `arguments_invalid`, `must be equal to one of the allowed values` (path `/chatHistory/0/role`).
