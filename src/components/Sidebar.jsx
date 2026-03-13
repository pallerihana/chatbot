import React from 'react';
import { Button, Card } from 'react-bootstrap';
import { BsChatDots, BsPlusCircle, BsGear } from 'react-icons/bs';

const Sidebar = () => {
  return (
    <Card className="sidebar-card h-100 border-0 rounded-0">
      <Card.Body className="d-flex flex-column p-3">
        <Button 
          variant="primary" 
          className="mb-4 d-flex align-items-center gap-2"
          onClick={() => window.location.reload()}
        >
          <BsPlusCircle size={20} />
          New Chat
        </Button>
        
        <div className="chat-history flex-grow-1">
          <div className="text-muted small mb-2">Recent Chats</div>
          <Button variant="light" className="w-100 text-start mb-2 d-flex align-items-center gap-2">
            <BsChatDots size={16} />
            <span className="text-truncate">Current Chat</span>
          </Button>
        </div>
        
        <Button variant="light" className="mt-auto d-flex align-items-center gap-2">
          <BsGear size={20} />
          Settings
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Sidebar;