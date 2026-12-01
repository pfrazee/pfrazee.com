'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import type { RenderResult } from 'mermaid'
import styles from './Mermaid.module.css'

const fontFamily = 'var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif'

// Mermaid's configuration is global, so keep each initialization and render together.
let renderQueue = Promise.resolve()
let nextDiagramId = 0

export default function Mermaid({ chart }: { chart: string }) {
  const { resolvedTheme } = useTheme()
  const container = useRef<HTMLDivElement>(null)
  const [diagram, setDiagram] = useState<RenderResult | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false

    renderQueue = renderQueue.then(async () => {
      if (cancelled) return

      try {
        const { default: mermaid } = await import('mermaid')
        await document.fonts.ready
        if (cancelled) return

        const dark = resolvedTheme === 'dark'
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          suppressErrorRendering: true,
          theme: dark ? 'redux-dark-color' : 'redux-color',
          look: 'neo',
          themeVariables: {
            darkMode: dark,
            fontFamily,
            edgeLabelBackground: dark ? '#0d0c16' : '#ffffff',
          },
          fontFamily,
          flowchart: { curve: 'rounded', diagramPadding: 16 },
        })

        const result = await mermaid.render(`mermaid-${++nextDiagramId}`, chart)
        if (!cancelled) {
          setDiagram(result)
          setFailed(false)
        }
      } catch {
        if (!cancelled) {
          setDiagram(null)
          setFailed(true)
        }
      }
    })

    return () => {
      cancelled = true
    }
  }, [chart, resolvedTheme])

  useEffect(() => {
    if (diagram && container.current) {
      diagram.bindFunctions?.(container.current)
    }
  }, [diagram])

  return (
    <figure className="not-prose my-6">
      {diagram ? (
        <div
          ref={container}
          className={styles.canvas}
          dangerouslySetInnerHTML={{ __html: diagram.svg }}
        />
      ) : (
        <>
          {failed && (
            <p role="alert" className="mb-2 text-sm text-red-700 dark:text-red-400">
              This diagram could not be rendered.
            </p>
          )}
          <pre className="overflow-x-auto rounded bg-gray-100 p-4 text-sm dark:bg-gray-900">
            <code>{chart}</code>
          </pre>
        </>
      )}
    </figure>
  )
}
