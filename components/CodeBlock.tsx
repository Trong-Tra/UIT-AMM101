'use client'

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

interface CodeBlockProps {
  code: string
  language?: string
}

export function CodeBlock({ code, language = 'solidity' }: CodeBlockProps) {
  return (
    <div className="rounded-lg border border-[#262626] overflow-hidden mb-6">
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: '16px',
          fontSize: '14px',
          lineHeight: '1.6',
          background: '#171717',
        }}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </div>
  )
}
