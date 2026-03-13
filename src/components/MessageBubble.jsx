import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BsClipboard, BsCheck2 } from 'react-icons/bs';

const MessageBubble = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Custom components for ReactMarkdown with styling
  const MarkdownComponents = {
    // Style paragraphs
    p: ({ children }) => <p style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>{children}</p>,
    
    // Style code blocks
    pre: ({ children }) => (
      <pre style={{ 
        background: '#f6f8fa', 
        padding: '1rem', 
        borderRadius: '0.5rem',
        overflowX: 'auto',
        marginBottom: '0.5rem'
      }}>
        {children}
      </pre>
    ),
    
    // Style inline code
    code: ({ inline, children }) => 
      inline ? (
        <code style={{ 
          background: '#f6f8fa', 
          padding: '0.2rem 0.4rem', 
          borderRadius: '0.25rem',
          fontSize: '0.9rem'
        }}>
          {children}
        </code>
      ) : (
        <code>{children}</code>
      ),
    
    // Style lists
    ul: ({ children }) => <ul style={{ marginBottom: '0.5rem', paddingLeft: '1.5rem' }}>{children}</ul>,
    ol: ({ children }) => <ol style={{ marginBottom: '0.5rem', paddingLeft: '1.5rem' }}>{children}</ol>,
    
    // Style headings
    h1: ({ children }) => <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{children}</h1>,
    h2: ({ children }) => <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{children}</h2>,
    h3: ({ children }) => <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{children}</h3>,
    
    // Style blockquotes
    blockquote: ({ children }) => (
      <blockquote style={{ 
        borderLeft: '4px solid #667eea', 
        paddingLeft: '1rem', 
        marginBottom: '0.5rem',
        color: '#666'
      }}>
        {children}
      </blockquote>
    ),
    
    // Style tables
    table: ({ children }) => (
      <table style={{ 
        borderCollapse: 'collapse', 
        width: '100%', 
        marginBottom: '0.5rem',
        fontSize: '0.9rem'
      }}>
        {children}
      </table>
    ),
    th: ({ children }) => (
      <th style={{ 
        border: '1px solid #ddd', 
        padding: '0.5rem', 
        background: '#f6f8fa',
        fontWeight: 'bold'
      }}>
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>
        {children}
      </td>
    ),
  };

  return (
    <div className={`message-row ${isUser ? 'user-message' : 'ai-message'}`}>
      <div className="message-avatar">
        {isUser ? '👤' : '🤖'}
      </div>
      <div className="message-content-wrapper">
        <div className={`message-bubble ${isUser ? 'user-bubble' : 'ai-bubble'}`}>
          {isUser ? (
            <div className="message-text">{message.content}</div>
          ) : (
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={MarkdownComponents}
            >
              {message.content}
            </ReactMarkdown>
          )}
        </div>
        {!isUser && (
          <button 
            className="copy-button btn btn-sm btn-link"
            onClick={handleCopy}
            title="Copy response"
          >
            {copied ? <BsCheck2 /> : <BsClipboard />}
          </button>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;