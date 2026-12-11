A short label (up to 5 words) for the call. It changes nothing in the reply: leave it out.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":"Sales | summarize Total=sum(Amount) by Region","maxRecords":25,"activityTitle":"Sales by region"}}
```
