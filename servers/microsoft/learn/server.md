Searches and reads Microsoft's official documentation and code samples. No `context`. Read-only.

Use it for how a Microsoft product, API, CLI or query language works; not for data in the tenant.

## Tools

| Tool | Use it to |
|---|---|
| `microsoft_docs_search` | Find documentation excerpts with title and URL. |
| `microsoft_docs_fetch` | Read a whole page as markdown. |
| `microsoft_code_sample_search` | Find code snippets. |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/learn","tool":"<tool name>"}`.

- `microsoft_docs_search`: `query`
- `microsoft_docs_fetch`: `url`
- `microsoft_code_sample_search`: `query`, `language`

## Across tools

- Order: `microsoft_docs_search`, then `microsoft_docs_fetch` when an excerpt is not enough.
- `microsoft_docs_fetch` ignores a `#section` anchor and returns the whole page.
