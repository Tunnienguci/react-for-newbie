"use client";

import { ContentBlock } from '@/lib/types';

function CodeBlock({ code, label, labelType }: { code: string; label?: string; labelType?: string }) {
  const labelClassMap: Record<string, string> = {
    good: 'label-good',
    bad: 'label-bad',
    ng: 'label-ng',
    rx: 'label-react',
  };
  
  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-lang">source code</span>
        {label && (
          <span className={`code-label-badge ${labelClassMap[labelType || 'good'] || 'label-good'}`}>
            {label}
          </span>
        )}
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function CompareBlock({ angular, react }: { angular: string; react: string }) {
  return (
    <div className="compare-grid">
      <div className="compare-panel panel-ng">
        <div className="compare-panel-header">
          <span>🅰 Angular Approach</span>
        </div>
        <pre><code>{angular}</code></pre>
      </div>
      <div className="compare-panel panel-rx">
        <div className="compare-panel-header">
          <span>⚛ React Approach</span>
        </div>
        <pre><code>{react}</code></pre>
      </div>
    </div>
  );
}

function CalloutBlock({ type, icon, text }: { type: string; icon: string; text: string }) {
  const typeMap: Record<string, string> = {
    tip: 'tip',
    warn: 'warn',
    danger: 'danger',
    info: 'info'
  };
  
  return (
    <div className={`callout ${typeMap[type] || 'info'}`}>
      <div className="callout-icon">{icon}</div>
      <div 
        className="callout-body" 
        dangerouslySetInnerHTML={{
          __html: text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                       .replace(/`([^`]+)`/g, '<code>$1</code>')
        }} 
      />
    </div>
  );
}

function QABlock({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="qa-block">
      <div className="qa-q">
        <p>{question}</p>
      </div>
      <div className="qa-a">
        <div dangerouslySetInnerHTML={{
          __html: answer.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                         .replace(/`([^`]+)`/g, '<code>$1</code>')
        }} />
      </div>
    </div>
  );
}

function MapTable({ headers, rows }: { headers: [string, string, string]; rows: { col1: string; col2: string; col3: string }[] }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            <td>{row.col1}</td>
            <td>{row.col2}</td>
            <td>{row.col3}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-content">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'text':
            return (
              <p 
                key={i} 
                dangerouslySetInnerHTML={{
                  __html: block.value.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                                     .replace(/`([^`]+)`/g, '<code>$1</code>')
                }} 
              />
            );
          case 'heading':
            return (
              <h2 key={i}>
                {block.value}
              </h2>
            );
          case 'code':
            return <CodeBlock key={i} {...block.value} />;
          case 'compare':
            return <CompareBlock key={i} {...block.value} />;
          case 'callout':
            return <CalloutBlock key={i} {...block.value} />;
          case 'qa':
            return <QABlock key={i} {...block.value} />;
          case 'table':
            return <MapTable key={i} {...block.value} />;
          case 'list':
            return (
              <ul key={i}>
                {block.value.map((item, j) => (
                  <li 
                    key={j} 
                    dangerouslySetInnerHTML={{
                      __html: item.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                                  .replace(/`([^`]+)`/g, '<code>$1</code>')
                    }} 
                  />
                ))}
              </ul>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
