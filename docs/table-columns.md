# Table columns

The Core package’s `docs/guides/table-columns.md` covers column declarations, resize keys,
fitting rules and content measurement. UTable uses stable column style metadata and shared
resize boundaries. The query stays in manual mode. See [collection
presentation](collections.md) for the scroll target, summaries and server rendering.

<a id="selection-allocation"></a>

`docs/api/backend/collections.md#useuitablesizing` in Core describes the selection allocation.

## Creation row

UTable’s `body-bottom` slot hosts the creation row before the native footer. The preview
uses the adapter’s neutral theme tokens. Core’s
`docs/api/backend/collections.md#table-creation-row-and-useuitableaddrow` describes the
shared creation action and its position relative to supporting footers.
