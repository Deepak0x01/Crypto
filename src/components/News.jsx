import { Row, Col, Card, Image, Form } from 'react-bootstrap';
import { news } from '../app/data';
import { useState } from 'react';
import { useGetCryptosQuery } from '../services/cryptoApi';

const demoImage = 'https://via.placeholder.com/300x200?text=Crypto+News';

const News = ({ simplified }) => {
  const [newsCategory, setNewsCategory] = useState('Cryptocurrency');
  const { data } = useGetCryptosQuery(100);
  const filteredNews =
    newsCategory === 'Cryptocurrency'
      ? news
      : news.filter((item) => {
          const text = `${item.title || ''} ${item.description || ''}`.toLowerCase();
          return text.includes(newsCategory.toLowerCase());
        });
  const displayedNews = simplified
    ? filteredNews.slice(0, 6)
    : filteredNews.slice(0, 100);

  return (
    <Row className="g-4">
      {!simplified && (
        <Col xs={12}>
          <Form.Select
            className="select-news mb-4"
            value={newsCategory}
            onChange={(e) => setNewsCategory(e.target.value)}
          >
            <option value="Cryptocurrency">Cryptocurrency</option>
            {data?.data?.coins?.map((coin) => (
              <option key={coin.id} value={coin.name}>
                {coin.name}
              </option>
            ))}
          </Form.Select>
        </Col>
      )}

      {displayedNews.length > 0 ? (
        displayedNews.map((item, i) => (
          <Col xs={12} sm={6} lg={4} key={i}>
            <Card className="news-card h-100 shadow-sm">
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="text-decoration-none text-dark"
              >
                <Card.Body>
                  <div className="news-image-container d-flex justify-content-between align-items-start mb-3">
                    <h5 className="news-title me-3">{item.title}</h5>
                    <Image
                      src={item.image_url || demoImage}
                      alt="news"
                      fluid
                      style={{
                        width: '100px',
                        height: '100px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                      }}
                    />
                  </div>

                  <p className="news-description">
                    {item.description?.length > 100
                      ? `${item.description.substring(0, 100)}...`
                      : item.description}
                  </p>

                  <div className="provider-container d-flex justify-content-between align-items-center mt-3">
                    <span className="text-muted">
                      {Array.isArray(item.creator)
                        ? item.creator.join(', ')
                        : item.creator || 'Unknown source'}
                    </span>
                  </div>
                </Card.Body>
              </a>
            </Card>
          </Col>
        ))
      ) : (
        <Col xs={12}>
          <h5>No news found for "{newsCategory}"</h5>
        </Col>
      )}
    </Row>
  );
};

export default News;