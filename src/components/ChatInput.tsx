import React, { useState } from 'react';

interface Props {
    onSend: (question: string) => void;
}

const ChatInput: React.FC<Props> = ({ onSend }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            onSend(input);
            setInput('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="input-group rounded-pill bg-light p-1 fixed-bottom mb-3 mx-auto" style={{ maxWidth: '600px', width: '100%' }}>
            <input
                type="text"
                className="form-control border-0 bg-transparent"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Please ask a question or initiate a search..."
                aria-label="Search input"
            />
            <button type="submit" className="btn btn-purple rounded-pill">
                <span className="visually-hidden">Send</span> &#x25B6;
            </button>
        </form>
    );
};

export default ChatInput;