import React, { useState, useEffect } from 'react';

interface Props {
    response: {
        answer: string;
        file_links: string[];
        recommendations: string[];
        related_content: { image: string; title: string; url: string }[];
    };
}

const ContentDisplay: React.FC<Props> = ({ response }) => {
    const [currentRelatedIndex, setCurrentRelatedIndex] = useState(0);
    const [typedAnswer, setTypedAnswer] = useState('');
    const [photoBase64, setPhotoBase64] = useState('');
    const [relatedImagesBase64, setRelatedImagesBase64] = useState<string[]>([]);

    const handlePrev = () => setCurrentRelatedIndex((prev) => Math.max(0, prev - 1));
    const handleNext = () => setCurrentRelatedIndex((prev) => Math.min(response.related_content.length - 1, prev + 1));

    // Typewriter effect for answer
    useEffect(() => {
        const words = response.answer.split(' ');
        let i = 0;
        const interval = setInterval(() => {
            if (i < words.length) {
                setTypedAnswer((prev) => (prev ? prev + ' ' + words[i] : words[i]));
                i++;
            } else {
                clearInterval(interval);
            }
        }, 50);
        return () => clearInterval(interval);
    }, [response.answer]);

    // Fetch image as base64
    const fetchImageAsBase64 = async (url: string) => {
        try {
            const proxyUrl = `https://allorigins.win/get?url=${encodeURIComponent(url)}`;
            const res = await fetch(proxyUrl);
            const data = await res.json();
            if (data.status.http_code === 200) {
                const base64 = data.contents.split(';base64,')[1] || data.contents;
                return base64;
            }
        } catch (error) {
            console.error('Image fetch error:', error);
        }
        return '';
    };

    // Load CEO photo
    useEffect(() => {
        if (response.file_links[0]) {
            fetchImageAsBase64(response.file_links[0]).then(setPhotoBase64);
        }
    }, [response.file_links]);

    // Load related images
    useEffect(() => {
        const loadImages = async () => {
            const base64Promises = response.related_content.map((item) =>
                item.image ? fetchImageAsBase64(item.image) : Promise.resolve('')
            );
            const base64s = await Promise.all(base64Promises);
            setRelatedImagesBase64(base64s);
        };
        loadImages();
    }, [response.related_content]);

    const renderBoldText = (text: string) => {
        const parts = text.split(/(?:\*\*)(.*?)(?:\*\*)/g);
        return parts.map((part, index) => {
            if (index % 2 === 1) {
                return <strong key={index}>{part}</strong>;
            }
            return part;
        });
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col">
                    <p>{renderBoldText(typedAnswer)}</p>
                    {photoBase64 && <img src={`data:image/png;base64,${photoBase64}`} alt="CEO Photo" className="img-fluid rounded mb-3" style={{ maxWidth: '200px' }} />}
                </div>
            </div>
            {response.related_content.length > 0 && (
                <div className="row mt-4">
                    <div className="col d-flex justify-content-center align-items-center">
                        <span className="cursor-pointer me-3" onClick={handlePrev}>&lt;</span>
                        <div className="text-center">
                            {relatedImagesBase64[currentRelatedIndex] ? (
                                <div>
                                    <img src={`data:image/png;base64,${relatedImagesBase64[currentRelatedIndex]}`} alt={response.related_content[currentRelatedIndex].title} className="img-fluid rounded mb-2" style={{ maxWidth: '150px' }} />
                                    <p>{response.related_content[currentRelatedIndex].title}</p>
                                </div>
                            ) : (
                                <p className="text-muted">No image available</p>
                            )}
                        </div>
                        <span className="cursor-pointer ms-3" onClick={handleNext}>&gt;</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContentDisplay;