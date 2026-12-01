# Mermaid diagrams in blog posts

Use a fenced `mermaid` code block in any MDX post. No import is needed:

````md
```mermaid
flowchart LR
    A[Canonical records] --> B[Sync]
    B --> C[Indexes and views]
```
````

Diagrams render in the browser and follow the site's light or dark theme. Mermaid loads only when a diagram is present. The source remains visible while loading, when JavaScript is unavailable, or if the diagram contains an error.

The default style uses pastel group colors, outlined nodes, and offset shadows, with the site's Space Grotesk font. Standard Mermaid `style` and `classDef` declarations still work for diagram-specific styling.

For an accessible title and description, use Mermaid's `accTitle` and `accDescr`:

````md
```mermaid
flowchart LR
    accTitle: Data ingestion
    accDescr: Canonical records sync into indexes and views.
    A[Canonical records] --> B[Sync] --> C[Indexes and views]
```
````

The `Mermaid` component is also available directly in MDX:

```mdx
<Mermaid
  chart={`sequenceDiagram
    App->>PDS: Write a record
    PDS-->>Indexer: Sync changes
`}
/>
```
