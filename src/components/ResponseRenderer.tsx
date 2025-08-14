import React from 'react';

interface RelatedItem {
	image: string;
	title: string;
	url: string;
}

interface ResponseData {
	answer: string;
	file_links: string[];
	recommendations: string[];
	related_content: RelatedItem[];
}

interface Props {
	response: ResponseData;
	onRecommendationClick?: (question: string) => void;
}

const ResponseRenderer: React.FC<Props> = ({ response, onRecommendationClick }) => {
	const renderBoldText = (text: string) => {
		const parts = text.split(/(?:\*\*)(.*?)(?:\*\*)/g);
		return parts.map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : <span key={index}>{part}</span>));
	};

	return (
		<div className="card border-0 shadow-sm">
			<div className="card-body">
				<div className="mb-3">
					<p className="mb-0">{renderBoldText(response.answer)}</p>
				</div>

				{response.file_links && response.file_links.length > 0 && (
					<div className="mb-3">
						<h6 className="fw-semibold">Files</h6>
						<ul className="list-unstyled mb-0">
							{response.file_links.map((link, idx) => (
								<li key={idx} className="mb-1">
									<a href={link} target="_blank" rel="noreferrer">{link}</a>
								</li>
							))}
						</ul>
					</div>
				)}

				{response.recommendations && response.recommendations.length > 0 && (
					<div className="mb-3">
						<h6 className="fw-semibold">You can also ask</h6>
						<div className="d-flex flex-wrap gap-2">
							{response.recommendations.map((rec, idx) => (
								<button
									key={idx}
									type="button"
									className="btn btn-sm btn-outline-secondary rounded-pill"
									onClick={() => onRecommendationClick && onRecommendationClick(rec)}
								>
									{rec}
								</button>
							))}
						</div>
					</div>
				)}

				{response.related_content && response.related_content.length > 0 && (
					<div>
						<h6 className="fw-semibold mb-2">Related content</h6>
						<div className="row g-3">
							{response.related_content.map((item, idx) => (
								<div className="col-12 col-sm-6 col-md-4" key={idx}>
									<a href={item.url} target="_blank" rel="noreferrer" className="text-decoration-none text-body">
										<div className="border rounded h-100 overflow-hidden">
											{item.image ? (
												<img src={item.image} alt={item.title} className="img-fluid w-100" style={{ objectFit: 'cover', height: '140px' }} />
											) : (
												<div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '140px' }}>
													<span className="text-muted">No image</span>
												</div>
											)}
											<div className="p-2 small fw-medium">{item.title}</div>
										</div>
									</a>
								</div>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default ResponseRenderer;