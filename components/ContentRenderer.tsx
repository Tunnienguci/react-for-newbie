"use client";

import { ContentBlock } from '@/lib/types';

function highlightCode(code: string) {
  if (!code) return '';
  
  // 1. Escape HTML
  let html = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

  // 2. We use a temporary placeholder for comments and strings to prevent keywords matching inside them
  const placeholders: string[] = [];
  
  // Match comments and save to placeholders
  html = html.replace(/(\/\/.*)/g, (match) => {
    placeholders.push(`<span class="cm">${match}</span>`);
    return `__COMMENT_PLACEHOLDER_${placeholders.length - 1}__`;
  });

  // Match strings and save to placeholders
  html = html.replace(/(&quot;.*?&quot;|&#039;.*?&#039;|\`.*?\`)/g, (match) => {
    placeholders.push(`<span class="str">${match}</span>`);
    return `__STRING_PLACEHOLDER_${placeholders.length - 1}__`;
  });

  // 3. Highlight Keywords
  html = html.replace(/\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|default|import|export|from|as|default|type|interface|class|extends|implements|constructor|super|this|new|delete|typeof|instanceof|void|async|await|try|catch|finally|throw|yield|static|get|set|readonly|private|protected|public)\b/g, '<span class="kw">$1</span>');

  // 4. Highlight Functions/Built-ins
  html = html.replace(/\b(useState|useEffect|useContext|useReducer|useCallback|useMemo|useRef|useImperativeHandle|useLayoutEffect|useDebugValue|React|Component|Observable|string|number|boolean|any|void|never|unknown|object|Symbol|Promise|Observable|fetch|axios|console|log|error|warn|info|debug)\b/g, '<span class="fn">$1</span>');

  // 5. Highlight Numbers
  html = html.replace(/\b(\d+)\b/g, '<span class="num">$1</span>');

  // 6. Restore placeholders
  placeholders.forEach((content, i) => {
    html = html.replace(`__COMMENT_PLACEHOLDER_${i}__`, content);
    html = html.replace(`__STRING_PLACEHOLDER_${i}__`, content);
  });

  return html;
}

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
        <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
      </pre>
    </div>
  );
}

function CompareBlock({ angular, react, left, right, leftTitle, rightTitle, leftType, rightType }: { angular?: string; react?: string; left?: string; right?: string; leftTitle?: string; rightTitle?: string; leftType?: string; rightType?: string }) {
  const leftContent = left || angular || '';
  const rightContent = right || react || '';
  
  const getHeaderInfo = (type: string | undefined, title: string | undefined, defaultTitle: string, defaultDotColor: string) => {
    let dotColor = defaultDotColor;
    let icon = '';
    let finalTitle = title || defaultTitle;

    if (type === 'good' || type === 'success') {
      dotColor = 'var(--accent-green)';
      icon = '✅ ';
    } else if (type === 'bad' || type === 'warn') {
      dotColor = 'var(--accent-pink)';
      icon = '❌ ';
    } else if (type === 'ng') {
      dotColor = '#ff6584';
      finalTitle = title || 'Angular Approach';
    } else if (type === 'rx') {
      dotColor = '#43e97b';
      finalTitle = title || 'React Approach';
    } else if (type === 'warn') {
      dotColor = 'var(--accent-yellow)';
    }

    return { dotColor, icon, finalTitle };
  };

  const leftInfo = getHeaderInfo(leftType || (angular ? 'ng' : 'warn'), leftTitle, 'Left Panel', 'var(--accent-yellow)');
  const rightInfo = getHeaderInfo(rightType || (react ? 'rx' : 'success'), rightTitle, 'Right Panel', 'var(--accent-green)');

  return (
    <div className="compare-grid">
      <div className="compare-panel">
        <div className="compare-panel-header">
          <span className="code-lang-dot" style={{ background: leftInfo.dotColor }}></span>
          <span>{leftInfo.icon}{leftInfo.finalTitle}</span>
        </div>
        <pre><code dangerouslySetInnerHTML={{ __html: highlightCode(leftContent) }} /></pre>
      </div>
      <div className="compare-panel">
        <div className="compare-panel-header">
          <span className="code-lang-dot" style={{ background: rightInfo.dotColor }}></span>
          <span>{rightInfo.icon}{rightInfo.finalTitle}</span>
        </div>
        <pre><code dangerouslySetInnerHTML={{ __html: highlightCode(rightContent) }} /></pre>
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
