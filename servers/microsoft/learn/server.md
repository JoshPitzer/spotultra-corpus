Searches and reads Microsoft's official documentation and code samples. No `context`. Read-only.

Use it for how a Microsoft product, API, CLI or query language works; not for data in the tenant.

## Tools

| Tool | Use it to |
|---|---|
| `microsoft_docs_search` | Find documentation excerpts with title and URL. |
| `microsoft_docs_fetch` | Read a whole page as markdown. |
| `microsoft_code_sample_search` | Find code snippets. |

## Across tools

- Order: `microsoft_docs_search`, then `microsoft_docs_fetch` when an excerpt is not enough.
- `microsoft_docs_fetch` ignores a `#section` anchor and returns the whole page.
