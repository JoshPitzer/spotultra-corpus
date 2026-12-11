The full URL of a Microsoft documentation page, usually a `contentUrl` from `microsoft_docs_search`.

```json
{"mode":"call","server_id":"microsoft/learn","tool":"microsoft_docs_fetch","arguments":{"url":"https://learn.microsoft.com/dax/dax-queries"}}
{"mode":"call","server_id":"microsoft/learn","tool":"microsoft_docs_fetch","arguments":{"url":"https://learn.microsoft.com/power-bi/transform-model/dax-query-view#considerations-and-limitations"}}
```

- A `#section` anchor is ignored: the whole page comes back.
- Microsoft documentation HTML pages only; not PDFs or other files.
- A relative path (`/dax/dax-queries`) or another site: "The provided URL is not a valid Microsoft documentation webpage link."
- A missing page: "The provided URL points to a page that could not be retrieved (possibly a 404 or network error)."
- These messages arrive as normal replies, not errors.
