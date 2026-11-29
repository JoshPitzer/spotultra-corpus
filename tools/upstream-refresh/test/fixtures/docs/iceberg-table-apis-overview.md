# Iceberg table APIs

- **Get configuration**

    `GET <BaseUrl>/v1/config?warehouse=<Warehouse>`

- **Load table**

    `GET <BaseUrl>/v1/<Prefix>/namespaces/<SchemaName>/tables/<TableName>`

```bash
curl -X GET "<BaseUrl>/v1/abc/namespaces/dbo/tables/sales"
```

```json
"endpoints": ["HEAD /v1/{prefix}/namespaces/{namespace}"]
```

Discovery:

```http
GET https://onelake.table.fabric.microsoft.com/api/v2/{workspaceId}/{itemId}/endpoints
```

Unknown base:

    GET <OtherBase>/v1/ignored
