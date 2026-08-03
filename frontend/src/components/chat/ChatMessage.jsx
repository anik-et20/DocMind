import React, { useState } from 'react';
import { Copy, Check, MessageSquare, Brain } from 'lucide-react';
import SourceCard from './SourceCard';

/**
 * Custom parser to render lightweight markdown structures:
 * - Code blocks: ```js ... ```
 * - Inline code: `code`
 * - Headings: ### title or ## title
 * - Bold: **text**
 * - Bullet lists: * item or - item
 * - Numbered lists: 1. item
 * @param {string} text - Raw message string
 */
const renderMessageText = (text) => {
  if (!text) return null;

  // Split by code blocks
  const parts = text.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    // Check if it is a code block
    if (part.startsWith('```')) {
      const match = part.match(/```(\w*)\n([\s\S]*?)```/);
      const language = match ? match[1] : '';
      const codeContent = match ? match[2].trim() : part.slice(3, -3).trim();

      return (
        <div key={index} className="my-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
          {language && (
            <div className="bg-slate-100 dark:bg-slate-950 px-4 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200/60 dark:border-slate-850">
              {language}
            </div>
          )}
          <pre className="p-4 bg-slate-950 text-slate-100 text-xs overflow-x-auto font-mono leading-relaxed">
            <code>{codeContent}</code>
          </pre>
        </div>
      );
    }

    // Process normal text lines
    const lines = part.split('\n');
    let listOpen = false;
    let listType = null; // 'ul' | 'ol'
    const listItems = [];
    const elements = [];

    const flushList = (keyPrefix) => {
      if (listItems.length > 0) {
        const Tag = listType === 'ol' ? 'ol' : 'ul';
        const classes = listType === 'ol' ? 'list-decimal pl-6 space-y-1.5 my-2' : 'list-disc pl-6 space-y-1.5 my-2';
        elements.push(
          <Tag key={`${keyPrefix}-list`} className={classes}>
            {listItems.map((item, idx) => (
              <li key={idx} className="text-sm leading-relaxed text-slate-700 dark:text-slate-350">{item}</li>
            ))}
          </Tag>
        );
        listItems.length = 0;
        listOpen = false;
        listType = null;
      }
    };

    lines.forEach((line, lineIdx) => {
      const trimmedLine = line.trim();

      // Heading 3
      if (trimmedLine.startsWith('### ')) {
        flushList(`h3-${lineIdx}`);
        elements.push(
          <h4 key={`h3-${lineIdx}`} className="text-sm font-bold text-slate-850 dark:text-slate-100 mt-4 mb-2">
            {parseInlineStyles(trimmedLine.slice(4))}
          </h4>
        );
        return;
      }

      // Heading 2
      if (trimmedLine.startsWith('## ')) {
        flushList(`h2-${lineIdx}`);
        elements.push(
          <h3 key={`h2-${lineIdx}`} className="text-base font-extrabold text-slate-900 dark:text-white mt-5 mb-2.5">
            {parseInlineStyles(trimmedLine.slice(3))}
          </h3>
        );
        return;
      }

      // Bullet List: * or -
      if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
        if (listOpen && listType !== 'ul') {
          flushList(`ul-flush-${lineIdx}`);
        }
        listOpen = true;
        listType = 'ul';
        listItems.push(parseInlineStyles(trimmedLine.slice(2)));
        return;
      }

      // Numbered List: 1. or 2.
      const matchNum = trimmedLine.match(/^(\d+)\.\s(.*)/);
      if (matchNum) {
        if (listOpen && listType !== 'ol') {
          flushList(`ol-flush-${lineIdx}`);
        }
        listOpen = true;
        listType = 'ol';
        listItems.push(parseInlineStyles(matchNum[2]));
        return;
      }

      // Empty line
      if (trimmedLine === '') {
        flushList(`empty-${lineIdx}`);
        elements.push(<div key={`space-${lineIdx}`} className="h-2" />);
        return;
      }

      // Regular paragraph line
      flushList(`p-${lineIdx}`);
      elements.push(
        <p key={`p-${lineIdx}`} className="text-sm leading-relaxed text-slate-700 dark:text-slate-350 my-1">
          {parseInlineStyles(line)}
        </p>
      );
    });

    flushList(`final-${index}`);
    return <React.Fragment key={index}>{elements}</React.Fragment>;
  });
};

/**
 * Parses bold **text** and inline `code` elements inside a string.
 */
const parseInlineStyles = (text) => {
  if (!text) return '';

  // Match codes and bold
  const regex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 text-xs font-mono font-bold text-primary-600 dark:text-primary-400">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-extrabold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
};

export default function ChatMessage({ message, onSourceClick }) {
  const { sender, text, sources, isError } = message;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isUser = sender === 'user';

  return (
    <div className={`flex w-full gap-4 py-6 px-4 md:px-6 border-b transition-colors duration-300 ${
      isUser 
        ? 'bg-transparent' 
        : 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-200/30 dark:border-slate-900/30'
    }`}>
      {/* Avatar Container */}
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-850 flex items-center justify-center text-slate-600 dark:text-slate-400 shadow-sm border border-slate-300/30 dark:border-slate-800">
            <MessageSquare className="w-4 h-4" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-md shadow-primary-500/10">
            <Brain className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Message Balloon Area */}
      <div className="flex-1 space-y-4 overflow-hidden">
        {/* Header Metadata */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {isUser ? 'You' : 'DocuMind AI'}
          </span>
          {!isUser && !isError && (
            <button
              onClick={handleCopy}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-350 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors"
              title="Copy answer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        {/* Content Box */}
        <div className="prose prose-sm dark:prose-invert max-w-none">
          {isError ? (
            <p className="text-rose-500 dark:text-rose-450 font-medium text-sm">{text}</p>
          ) : (
            renderMessageText(text)
          )}
        </div>

        {/* Citations block */}
        {!isUser && sources && sources.length > 0 && (
          <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-850">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              Sources
            </p>
            <div className="flex flex-wrap gap-2.5">
              {sources.map((source, index) => (
                <SourceCard
                  key={index}
                  source={source}
                  onClick={() => onSourceClick(source)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
