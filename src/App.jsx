import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Sidebar from './components/Sidebar';
import ChatContainer from './components/ChatContainer';
import './styles/chat.css';

function App() {
  return (
    <Container fluid className="app-container p-0">
      <Row className="g-0 h-100">
        <Col md={3} lg={2} className="sidebar-col">
          <Sidebar />
        </Col>
        <Col md={9} lg={10} className="chat-col">
          <ChatContainer />
        </Col>
      </Row>
    </Container>
  );
}

export default App;