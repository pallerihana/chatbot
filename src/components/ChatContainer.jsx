import React, { useRef, useEffect, useCallback } from 'react';
import { Card } from 'react-bootstrap';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import useChat from '../hooks/useChat';

const ChatContainer = () => {
  const { messages, loading, sendMessage, clearChat } = useChat();
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  // Improved scroll function with multiple strategies
  const scrollToBottom = useCallback(() => {
    if (messagesEndRef.current) {
      // Use scrollIntoView with behavior
      messagesEndRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'end',
        inline: 'nearest'
      });
    }
  }, []);

  // Alternative scroll method using container
  const scrollContainerToBottom = useCallback(() => {
    if (messagesContainerRef.current) {
      const container = messagesContainerRef.current;
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, []);

  // Scroll on new messages or loading state changes
  useEffect(() => {
    // Try both methods to ensure scrolling works
    scrollToBottom();
    setTimeout(scrollContainerToBottom, 100); // Fallback after a short delay
  }, [messages, loading, scrollToBottom, scrollContainerToBottom]);

  // Force scroll after AI response completes
  useEffect(() => {
    if (!loading && messages.length > 0) {
      // Double-check scroll after loading completes
      setTimeout(() => {
        scrollToBottom();
        scrollContainerToBottom();
      }, 150);
    }
  }, [loading, messages.length, scrollToBottom, scrollContainerToBottom]);

  // Add resize observer to handle content height changes
  useEffect(() => {
    if (!messagesContainerRef.current) return;

    const observer = new ResizeObserver(() => {
      scrollToBottom();
    });

    observer.observe(messagesContainerRef.current);

    return () => observer.disconnect();
  }, [scrollToBottom]);

  return (
    <Card className="chat-container-card h-100 border-0 rounded-0">
      <Card.Header className="chat-header d-flex justify-content-between align-items-center py-3 px-4">
        <h5 className="mb-0">AI Assistant</h5>
        <button 
          className="btn btn-sm btn-outline-secondary"
          onClick={clearChat}
          title="Clear chat"
        >
          Clear Chat
        </button>
      </Card.Header>
      
      <Card.Body 
        className="chat-messages p-4" 
        ref={messagesContainerRef}
        style={{ 
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {messages.length === 0 ? (
          <div className="welcome-message text-center text-muted mt-5">
            <h2>Welcome to AI Chat!</h2>
            <p>Start a conversation with the AI assistant.</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <MessageBubble key={index} message={message} />
          ))
        )}
        
        {loading && (
          <div className="message-row ai-message">
            <div className="message-avatar">🤖</div>
            <div className="message-content-wrapper">
              <div className="message-bubble ai-bubble">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} style={{ height: '1px' }} />
      </Card.Body>
      
      <Card.Footer className="chat-footer p-3">
        <ChatInput onSendMessage={sendMessage} loading={loading} />
      </Card.Footer>
    </Card>
  );
};

export default ChatContainer;