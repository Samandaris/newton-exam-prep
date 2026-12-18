import katex from 'katex'
import { useLanguage } from '../state/useLanguage'

type Segment = { kind: 'text'; value: string } | { kind: 'math'; value: string; display: boolean }

const mathDelimiters = /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$|\$(?!\$)[^$\n]+?\$)/g

function splitContent(content: string): Segment[] {
  const segments: Segment[] = []
  let cursor = 0

  for (const match of content.matchAll(mathDelimiters)) {
    const token = match[0]
    const start = match.index ?? 0
    if (start > cursor) segments.push({ kind: 'text', value: content.slice(cursor, start) })

    const display = token.startsWith('$$') || token.startsWith('\\[')
    const trim = token.startsWith('$$') || token.startsWith('\\[') || token.startsWith('\\(') ? 2 : 1
    const closeTrim = token.startsWith('$$') || token.startsWith('\\[') || token.startsWith('\\(') ? 2 : 1
    segments.push({ kind: 'math', value: token.slice(trim, -closeTrim), display })
    cursor = start + token.length
  }

  if (cursor < content.length) segments.push({ kind: 'text', value: content.slice(cursor) })
  return segments.length ? segments : [{ kind: 'text', value: content }]
}

function renderMath(value: string, display: boolean): string | null {
  try {
    // A small number of checked source solutions use `\sqrtx` as shorthand for `\sqrt{x}`.
    const compatibleLatex = value.replace(/\\sqrtx\b/g, '\\sqrt{x}')
    return katex.renderToString(compatibleLatex, {
      displayMode: display,
      output: 'htmlAndMathml',
      throwOnError: true,
      trust: false,
    })
  } catch {
    return null
  }
}

export function MathContent({ content, className = '' }: { content: string; className?: string }) {
  const { t } = useLanguage()
  return (
    <div className={`math-content ${className}`.trim()}>
      {splitContent(content).map((segment, index) => {
        if (segment.kind === 'text') return <span className="math-prose" key={`text-${index}`}>{segment.value}</span>
        const rendered = renderMath(segment.value, segment.display)
        if (!rendered) {
          return <span className="math-error" role="status" aria-label={t.mathContent.unavailable} key={`error-${index}`}>{t.mathContent.unavailable}</span>
        }
        return segment.display
          ? <div className="math-scroll" key={`display-${index}`}><span dangerouslySetInnerHTML={{ __html: rendered }} /></div>
          : <span className="math-inline" key={`inline-${index}`} style={{ display: 'inline-block', maxWidth: '100%', overflowX: segment.value.length > 40 ? 'auto' : 'hidden', overflowY: 'hidden', verticalAlign: 'middle' }} dangerouslySetInnerHTML={{ __html: rendered }} />
      })}
    </div>
  )
}
