import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import './Chatbot.css';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

interface ValidationResult {
  success?: string;
  error?: string;
  details?: string[];
  data?: Record<string, string>;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const newMessages: Message[] = [...messages, { text: input, sender: 'user' }];
    setMessages(newMessages);
    setInput('');

    const response = await fetch('/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await response.json();
    setMessages([...newMessages, { text: data.response, sender: 'bot' }]);
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/upload', {
      method: 'POST',
      body: formData,
    });

    const result: ValidationResult = await response.json();
    setValidationResult(result);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <div className="chatbot-container">
      <h1>XBTO On-boarding Assistant</h1>
      <div className="chatbot-messages">
        {validationResult && (
          <div className={`validation-result ${validationResult.error ? 'invalid' : 'valid'}`}>
            <h3>{validationResult.error ? '✗ Image Invalid' : '✓ Image Valid'}</h3>
            {validationResult.details && <p>{validationResult.details.join(', ')}</p>}
            {validationResult.data && (
              <ul>
                {Object.entries(validationResult.data).map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {value || 'N/A'}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chatbot-input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your message..."
        />
        <button onClick={handleSend}>Send</button>
        <div {...getRootProps({ className: 'dropzone' })}>
          <input {...getInputProps()} />
          <button>Choose File</button>
        </div>
        <button onClick={() => document.querySelector<HTMLDivElement>('.dropzone')?.click()}>
          Upload File
        </button>
      </div>
    </div>
  );
};

export default Chatbot;