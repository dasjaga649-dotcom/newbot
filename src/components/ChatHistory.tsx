import React from 'react';
import ResponseRenderer from './ResponseRenderer';

interface HistoryItem {
    question: string;
    response: any; // Use ResponseData type or null during loading
}

interface Props {
    history: HistoryItem[];
    onRecommendationClick: (question: string) => void;
}

const ChatHistory: React.FC<Props> = ({ history, onRecommendationClick }) => {
    return (
        <div className="flex-grow-1 overflow-auto p-3">
            {history.map((item, index) => (
                <div key={index} className="mb-4">
                    <div className="alert alert-purple rounded-pill d-flex align-items-center p-2">
                        <span className="me-2" style={{ background: '#9370DB', borderRadius: '50%', width: '20px', height: '20px', display: 'inline-block' }}></span>
                        {item.question}
                    </div>
                    {item.response === null ? (
                        <div className="card border-0 shadow-sm animate-pulse">
                            <div className="card-body bg-light p-4">
                                <p className="placeholder-glow">
                                    <span className="placeholder col-12"></span>
                                </p>
                            </div>
                        </div>
                    ) : (
                        <ResponseRenderer response={item.response} onRecommendationClick={onRecommendationClick} />
                    )}
                </div>
            ))}
        </div>
    );
};

export default ChatHistory;