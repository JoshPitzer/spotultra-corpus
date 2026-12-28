# Item definition 28: notebook

## Source

- [Notebook definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/notebook-definition): the two formats, the single content part, and an example of each format.
- [Best practices for Fabric CI/CD](https://learn.microsoft.com/en-us/fabric/fundamentals/understand-best-practices-fabric-cicd): the names of the default lakehouse members, shown for the Git source format.
- The [spec copy](../../../tools/sources/authoring/notebook/actions/notebook.json) of `fabric/509` and `fabric/519`: the file extensions of each format, and the format used when none is given.
- [Python notebook runtime and kernel lifecycle](https://learn.microsoft.com/en-us/fabric/data-engineering/python-notebook-runtime-lifecycle): the Python versions, but not how a definition names one.
- [T-SQL support in notebooks](https://learn.microsoft.com/en-us/fabric/data-engineering/author-tsql-notebook): that the warehouse is one in the notebook's workspace, and that the primary one runs the code.
- Notebooks in Microsoft's public repositories, for the names of the kernel and warehouse members: [openrowset.ipynb](https://github.com/microsoft/fabric-samples/blob/main/features-samples/data-warehouse/openrowset.ipynb) (T-SQL on a SQL analytics endpoint), [warehouse_training_lab](https://github.com/microsoft/fabric-warehouse-training-lab/blob/main/warehouse_training_lab.Notebook/notebook-content.sql) (T-SQL on a warehouse) and [RunLoadTest.ipynb](https://github.com/microsoft/fabric-toolbox/blob/main/tools/FabricLoadTestTool/RunLoadTest.ipynb) (a Python version).
- A [notebook in a public repository](https://github.com/ksridharbi/InspiDEV/blob/main/Notebook%202.Notebook/notebook-content.sql) that is not Microsoft's, for the value `MountedWarehouse`.
- [Spark connector for Fabric Data Warehouse](https://learn.microsoft.com/fabric/data-engineering/spark-data-warehouse-connector): that the connector looks for a warehouse in the workspace of the attached lakehouse, and the option that names another workspace.
- [Private Link support for the Spark connector](https://learn.microsoft.com/fabric/data-engineering/spark-data-warehouse-connector-private-link): the two values of `writeStrategy`, and that the connector picks the multi-threaded one by itself under Private Link.
- [NotebookUtils variable library utilities](https://learn.microsoft.com/fabric/data-engineering/notebookutils/notebookutils-variable-library): the call that reads a variable and the form of its path.
- [Item reference](https://learn.microsoft.com/en-us/fabric/cicd/variable-library/item-reference-variable-type) and [connection reference](https://learn.microsoft.com/en-us/fabric/cicd/variable-library/connection-reference-variable-type) variables: an example that reads each in Python.
- The `parameters` tag and the members of `environment` are in none of these. They rest on the tests below.

## Service behaviour

Tested on 2026-12-23 to 2026-12-25, 2026-12-27 and 2026-12-28 (UTC) in a development tenant, with creates, updates and runs of notebooks that differed in one member. Runs were checked by the value the notebook returned, by the table or view it created, or by a statement that fails on the wrong database.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `nbformat` and `nbformat_minor` are required | The source only shows them in an example. A create without either was refused with `InvalidNotebookContent`. `nbformat` 3 was refused as well; with `nbformat_minor` 2 a notebook was created and ran |
| `metadata.language_info.name` is required | A create without `metadata` was accepted. The run then failed with `InvalidRequest`, which asks for this member |
| `language_info.name` is `python`, `sql`, `scala` or `r` | The source shows only `python`. A notebook in each language ran and gave its result. `sparksql`, `R` and an invented name were stored, and refused by the run |
| `kernel_info.name` `jupyter` | Not in the articles. The notebook ran as plain Python, without a Spark session. Without `kernel_info` it ran on Spark, and so did one with an invented name, with no error. So did one with only `jupyter_kernel_name`, so `name` is required |
| `jupyter_kernel_name` | Not in the articles. Notebooks with `python3.10`, `python3.11` and `python3.12` each reported that version. With `python3.9` the create was accepted and the run failed |
| `jupyter_kernel_name` can be left out | Python 3.10 ran, although the lifecycle page gives 3.12 as the default |
| `kernel_info.name` `sqldatawarehouse` | Not in the articles. With `language_info.name` `sql`, T-SQL cells ran on the warehouse. Without a kernel, `sql` runs as Spark SQL |
| `dependencies.warehouse` is required for T-SQL | A create without it was accepted, and the run failed without a detailed error. So did a notebook with `known_warehouses` and no `default_warehouse` |
| `known_warehouses` is needed only for a SQL analytics endpoint | The samples always have it. A notebook with only `default_warehouse` created its table in a warehouse. For an endpoint the run failed with `DatamartNotFound` |
| `known_warehouses[].type` for a lakehouse's endpoint is `Lakewarehouse` | A view was created on the endpoint and gave the right count. With `Datawarehouse`, with no `type`, or with no `id`, the run failed with `DatamartNotFound`. `MirroredWarehouse` and an invented type were refused with `InvalidNotebookContent` |
| `known_warehouses[].type` for a mirrored database's endpoint is `MountedWarehouse` | The T-SQL ran in the mirrored database. With `Lakewarehouse` the run failed with `DatamartNotFound` |
| It is `MountedWarehouse` for a SQL database's endpoint too | T-SQL ran in the database and read its rows. With the ID of the database itself instead of its endpoint, the run failed with `DM_InvalidRequest_DatamartNotFound` |
| The warehouse is in the notebook's workspace | With a warehouse of another workspace the run failed with `ArtifactWorkspaceMismatchException` |
| The default lakehouse is in `metadata.dependencies.lakehouse` | The source shows it only for the Git source format. A Spark notebook read a table by its short name, and a plain Python notebook saw the lakehouse's tables in its mounted folder. Without a lakehouse the same Spark code failed |
| `default_lakehouse` and `default_lakehouse_workspace_id` are required | Creates without them were accepted. Without the ID the run failed on the table. Without the workspace (and the name) it failed because the workspace ID was not a valid GUID |
| `default_lakehouse_name` is not in the entry | The source shows it. The notebook read the table without it |
| `metadata.dependencies.environment` | Not in the source. The run reported the attached environment. Without `environmentId`, and without `workspaceId`, the run failed with an error that names both |
| `cells` is required | A create without it was accepted, and the run failed |
| `cell_type` is required, and is `code` or `markdown` | A cell without it, or with an invented value, was refused with `InvalidNotebookContent` |
| `raw` is not in the entry | Fabric accepted a `raw` cell, and the notebook ran. Reading its definition in the default format then failed with `IPynbToPyFailure`; the same notebook with a `markdown` cell could be read |
| `source` is required | A create with a cell without it was accepted, and the run failed with `InvalidRequest` |
| Lines in `source` end with `\n` | Two lines without it were stored as one, and the run failed. One string in place of the array ran |
| The `parameters` tag | Not in the source. A run's parameter replaced the variable of the tagged cell, on Spark and in plain Python. Without the tag the run succeeded and ignored the parameter. How the run is started matters too: in plain Python the parameter arrived through the `parameters` list of `fabric/515` and through `executionData.parameters` of `fabric/370`. The `parameters` list of `fabric/370` was accepted, and the notebook kept its default |
| Members left out of the entry | A code cell with only `cell_type` and `source` ran, so `execution_count`, `outputs` and the cell's `metadata` are not needed |
| `{file_name}.ipynb` | Fabric does not check the name: `any-name.ipynb` and even `a.json` were accepted. It returned the content as `notebook-content.ipynb`. The entry leaves the name to the client |
| One part | Two parts were accepted. The first was stored and the second was dropped without an error. An empty list was refused with `InvalidInput` |
| Git source without the first marker line | A plain script was refused with `PyToIPynbFailure`, which names the line it expects |
| Git source with only the first marker line | Accepted, and the notebook held no cells: the code was lost without an error |
| Git source with the first line and a cell marker | Ran |
| The spelling of the Git source format | `fabricGitSource` and `FabricGitSource` were both accepted |
| A reference read from a variable library is a dict | The examples call `.value()` on its members. On runtimes 1.3 and 2.0 and in plain Python, `get` returned a dict with `workspaceId` and `itemId`, or with `connectionId`, whose values are text, so `.value()` failed. The job named only a failed statement. The other types came back as `str`, `int`, `float` and `bool`. A name with a hyphen was read. An item reference was a `Map` in Scala on runtime 1.3, and an environment with the same two names in R |
| `writeStrategy` is left out of `synapsesql` writes | The source recommends both values and mentions no rounding. With either, decimals in columns that contain nulls were rounded to whole numbers and the write reported success. Decimal columns without nulls were exact, and so was every value without `writeStrategy` |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `formats` is `ipynb` | With the format left out, an `.ipynb` part was refused with `PyToIPynbFailure`, because the default is the Git source format. An invented format was refused with `InvalidDefinitionFormat` |
| An update replaces everything | A notebook with two cells and a default lakehouse, updated with one cell and no lakehouse, kept only that cell |

### Not tested

- A `synapsesql` read or write without `Constants.WorkspaceId` in a notebook whose default lakehouse is in another workspace than the warehouse. The source states it for a notebook, and a Spark job failed so ([item definition 1](../1/evidence.md)).
- A variable library in another workspace. The source says that only the notebook's own works. This needs a second workspace.
- A variable library read in a run that a service principal starts. The source says that it is not supported. This needs a service principal.
- A `synapsesql` write under Private Link, where the connector picks the multi-threaded value by itself. It needs a tenant or workspace with Private Link.

## Decisions

- The Git source parts are left out. `ipynb` covers every language the article lists, plain Python, T-SQL, the lakehouse, the warehouse and the environment. The Git source format needs marker lines, and a file with only some of them loses its code without an error. A client that reads a notebook to change it should ask `fabric/513` for `ipynb`.
- `raw` is left out of `values` although Fabric accepts it, because it breaks reading the definition in the default format.
- `.platform` is left out. The article says it is not mandatory, and no create or update needed it.
- `Datawarehouse`, the `type` of a warehouse, is left out: a warehouse needs no `known_warehouses`.
- That Python 3.10 runs when no version is given is left out: a client that needs a version names it.
- The code in `source` is the client's and is not described. The notes on `synapsesql` and on variable libraries are the exceptions: the loss of decimals gives no error, and the errors for a warehouse in another workspace and for Microsoft's example of a reference do not name the cause.
- That the names of a library and a variable are case-sensitive is left out: a client writes them as they are.
- The format an operation uses when none is given is in its own value source (`if_omitted`), not here.
