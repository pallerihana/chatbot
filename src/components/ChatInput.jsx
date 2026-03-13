import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { BsSend } from 'react-icons/bs';

const ChatInput = ({ onSendMessage, loading }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !loading) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <InputGroup className="chat-input-group">
        <Form.Control
          as="textarea"
          rows={1}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message here..."
          disabled={loading}
          className="chat-textarea"
          style={{ resize: 'none' }}
        />
        <Button 
          variant="primary" 
          type="submit" 
          disabled={!message.trim() || loading}
          className="send-button"
        >
          <BsSend size={18} />
        </Button>
      </InputGroup>
    </Form>
  );
};

export default ChatInput;