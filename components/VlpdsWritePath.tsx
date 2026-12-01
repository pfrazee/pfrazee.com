// Write-path geometry adapted from https://pds.sensorthings.dev/docs/overview.
const diagramStyles = `.vlpds-write-path {
  --ink: #28253d;
  --muted: #676477;
  --surface: #ffffff;
  --lavender: #fdf4ff;
  --amber: #fff7ed;
  --blue: #eff6ff;
  --mint: #f0fdfa;
  --blue-ink: #2563a0;
  --shadow: rgb(40 37 61 / 8%);
  font-family: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
  letter-spacing: normal;
}
.dark .vlpds-write-path {
  --ink: #e4e0f0;
  --muted: #b0aabd;
  --surface: #030712;
  --lavender: #2d2138;
  --amber: #382c20;
  --blue: #1a2c40;
  --mint: #17342f;
  --blue-ink: #93c5fd;
  --shadow: rgb(0 0 0 / 25%);
}
.vlpds-write-path .dg-t-accent { --node-fill: var(--lavender); }
.vlpds-write-path .dg-t-amber { --node-fill: var(--amber); }
.vlpds-write-path .dg-t-blue { --node-fill: var(--blue); --edge: var(--blue-ink); }
.vlpds-write-path .dg-t-solid { --node-fill: var(--mint); }
.vlpds-write-path .dg-s {
  fill: var(--node-fill, var(--surface));
  stroke: var(--ink);
  stroke-width: 1.5px;
  filter: drop-shadow(2px 3px 0 var(--shadow));
}
.vlpds-write-path .dg-lid {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.5px;
}
.vlpds-write-path .dg-l {
  fill: var(--ink);
  text-anchor: middle;
  font-size: 13px;
  font-weight: 500;
}
.vlpds-write-path .dg-sub {
  fill: var(--muted);
  text-anchor: middle;
  font-size: 11px;
}
.vlpds-write-path .dg-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
}
.vlpds-write-path .dg-e path {
  fill: none;
  stroke: var(--edge, var(--ink));
  stroke-width: 1.5px;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.vlpds-write-path .dg-ah { fill: var(--edge, var(--ink)); }
.vlpds-write-path .dg-el rect { fill: var(--surface); }
.vlpds-write-path .dg-el text {
  fill: var(--edge, var(--muted));
  text-anchor: middle;
  font-size: 11px;
  font-weight: 400;
}`

export default function VlpdsWritePath() {
  return (
    <figure className="not-prose my-8">
      <div
        className="overflow-x-auto"
        role="region"
        aria-label="Scrollable vlpds write-path diagram"
        tabIndex={0}
      >
        <svg
          className="vlpds-write-path block h-auto w-full min-w-[720px]"
          viewBox="-14 -14 848 210"
          width="848"
          height="210"
          role="img"
          aria-label="The write path. A commit is acknowledged only after the segment holding it, and every earlier one, is in the object store."
        >
          <style>{diagramStyles}</style>
          <g className="dg-e dg-t-ink">
            <path d="M140,30 L194,30"></path>
            <polygon className="dg-ah" points="200,30 193,33.9 193,26.2"></polygon>
          </g>
          <g className="dg-e dg-t-ink">
            <path d="M360,30 L414,30"></path>
            <polygon className="dg-ah" points="420,30 413,33.9 413,26.2"></polygon>
          </g>
          <g className="dg-e dg-t-ink">
            <path d="M580,30 L634,30"></path>
            <polygon className="dg-ah" points="640,30 633,33.9 633,26.2"></polygon>
          </g>
          <g className="dg-e dg-t-ink">
            <path d="M730,60 L730,124"></path>
            <polygon className="dg-ah" points="730,130 726.2,123 733.9,123"></polygon>
          </g>
          <g className="dg-e dg-t-ink">
            <path d="M640,156 L586,156"></path>
            <polygon className="dg-ah" points="580,156 587,152.2 587,159.9"></polygon>
          </g>
          <g className="dg-e dg-t-blue">
            <path d="M658,60 L658,87 Q658,95 650,95 L288,95 Q280,95 280,103 L280,124"></path>
            <polygon className="dg-ah" points="280,130 276.2,123 283.9,123"></polygon>
          </g>
          <g className="dg-n dg-t-ink dg-sh-box">
            <rect className="dg-s" x="0" y="0" width="140" height="60" rx="6"></rect>
            <text className="dg-l" x="70" y="27">
              createRecord
            </text>
            <text className="dg-sub" x="70" y="42">
              any node
            </text>
          </g>
          <g className="dg-n dg-t-accent dg-sh-box">
            <rect className="dg-s" x="200" y="0" width="160" height="60" rx="6"></rect>
            <text className="dg-l" x="280" y="27">
              Repo worker
            </text>
            <text className="dg-sub" x="280" y="42">
              MST path · sign commit
            </text>
          </g>
          <g className="dg-n dg-t-accent dg-sh-box">
            <rect className="dg-s" x="420" y="0" width="160" height="60" rx="6"></rect>
            <text className="dg-l" x="500" y="27">
              Log writer
            </text>
            <text className="dg-sub" x="500" y="42">
              group commit
            </text>
          </g>
          <g className="dg-n dg-t-amber dg-sh-store">
            <path className="dg-s" d="M640,8 A90,8 0 0 1 820,8 V52 A90,8 0 0 1 640,52 Z"></path>
            <path className="dg-lid" d="M640,8 A90,8 0 0 0 820,8"></path>
            <text className="dg-l" x="730" y="31">
              <tspan className="dg-code">
                log/…/{'{'}ordinal{'}'}.seg
              </tspan>
            </text>
            <text className="dg-sub" x="730" y="46">
              If-None-Match PUT
            </text>
          </g>
          <g className="dg-n dg-t-ink dg-sh-box">
            <rect className="dg-s" x="640" y="130" width="180" height="52" rx="6"></rect>
            <text className="dg-l" x="730" y="153">
              SlateDB memtable
            </text>
            <text className="dg-sub" x="730" y="168">
              apply for reads
            </text>
          </g>
          <g className="dg-n dg-t-solid dg-sh-box">
            <rect className="dg-s" x="420" y="130" width="160" height="52" rx="6"></rect>
            <text className="dg-l" x="500" y="153">
              HTTP 200
            </text>
            <text className="dg-sub" x="500" y="168">
              cid · rev
            </text>
          </g>
          <g className="dg-n dg-t-blue dg-sh-box">
            <rect className="dg-s" x="200" y="130" width="160" height="52" rx="6"></rect>
            <text className="dg-l" x="280" y="153">
              Firehose
            </text>
            <text className="dg-sub" x="280" y="168">
              merged across nodes
            </text>
          </g>
          <g className="dg-el dg-t-ink">
            <rect x="670.1" y="83" width="119.7" height="18" rx="4"></rect>
            <text x="730" y="96">
              durable, then apply
            </text>
          </g>
          <g className="dg-el dg-t-blue">
            <rect x="417.2" y="86" width="103.6" height="18" rx="4"></rect>
            <text x="469" y="99">
              sealed segments
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
        Write path adapted from the{' '}
        <a
          href="https://pds.sensorthings.dev/docs/overview#the-shape-of-the-system"
          className="underline underline-offset-2"
        >
          vlpds docs
        </a>
        .
      </figcaption>
    </figure>
  )
}
