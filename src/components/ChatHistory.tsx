import React from 'react';
import ResponseRenderer from './ResponseRenderer';

interface HistoryItem {
    question: string;
    response: any; // Keep loose to allow partials/nulls during loading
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
                    <div className="alert alert-purple rounded-pill d-inline-flex align-items-center p-2 mb-2">
                        <span className="me-2" style={{ background: '#9370DB', borderRadius: '50%', width: '20px', height: '20px', display: 'inline-block' }}></span>
                        {item.question}
                    </div>
                    {item.response === null ? (
                        <div className="card border-0 shadow-sm">
                            <div className="card-body bg-light p-4">
                                <p className="placeholder-glow mb-0">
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