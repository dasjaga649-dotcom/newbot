import React, { useState } from 'react';
import ChatInput from './components/ChatInput';
import ChatHistory from './components/ChatHistory';
import ContentDisplay from './components/ResponseRenderer'; // New component for content only
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

interface ResponseData {
  answer: string;
  file_links: string[];
  recommendations: string[];
  related_content: { image: string; title: string; url: string }[];
}

const App: React.FC = () => {
  const [history, setHistory] = useState<{ question: string; response: ResponseData | null }[]>([]);
  const [showChat, setShowChat] = useState(false);

  const handleSend = async (question: string) => {
    setHistory([...history, { question, response: null }]);
    try {
      const response = await fetch('http://localhost:3001/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: question }),
      });
      const data = await response.json();
      setHistory((prev) => {
        const newHistory = [...prev];
        newHistory[newHistory.length - 1] = { question, response: data.response };
        return newHistory;
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex flex-column bg-white p-3">
      <header className="d-flex align-items-center p-3">
        <img src="https://hutechsolutions.com/wp-content/uploads/2024/08/hutech-logo-1.svg" alt="Hutech Solutions Logo" style={{ height: '50px', marginRight: '10px' }} />
        <img src="https://hutechsolutions.com/wp-content/uploads/2024/08/cmmi-level3-logo.svg" alt="CMMI Level 3" style={{ height: '50px', marginRight: 'auto' }} />
        <button className="btn btn-primary" onClick={() => setShowChat(!showChat)}>Chat Bot</button>
      </header>
      {showChat && (
        <>
          <ChatHistory history={history} />
          <ChatInput onSend={handleSend} />
          {history[history.length - 1]?.response && (
            <ContentDisplay response={history[history.length - 1].response} />
          )}
        </>
      )}
    </div>
  );
};

export default App;