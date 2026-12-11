The person's question in plain language, which the DAX should answer.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GenerateQuery","arguments":{"artifactId":"<semantic model id>","userInput":"Top 3 regions by total amount"}}
```

- One question per call; earlier turns go in `chatHistory`.

Error when missing: `arguments_invalid`, `must have required property 'userInput'`.
