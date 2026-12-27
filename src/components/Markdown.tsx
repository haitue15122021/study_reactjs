import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
        {children}
      </ReactMarkdown>
    </div>
  )
}

/** Một dòng Markdown (in đậm, code) nằm trong tiêu đề hoặc đoạn văn có sẵn. */
export function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown allowedElements={['strong', 'em', 'code']} unwrapDisallowed>
      {children}
    </ReactMarkdown>
  )
}
