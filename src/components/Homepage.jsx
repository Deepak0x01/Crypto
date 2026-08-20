import { millify } from 'millify';
import { Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useGetCryptosQuery } from '../services/cryptoApi';
import { Cryptocurrencies, News } from '.';

const Homepage = () => {
  const { data, isFetching, error } = useGetCryptosQuery(10);
  const globalStats = data?.data?.stats;

  if (isFetching) {
    return (
      <div className="text-center my-4">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="my-4">
        Failed to load crypto data.
      </Alert>
    );
  }

  if (!globalStats) {
    return (
      <Alert variant="warning" className="my-4">
        No crypto stats available right now.
      </Alert>
    );
  }

  return (
    <>
      <h2 className="heading mb-4">Global Crypto Stats</h2>

      <Row className="g-4 mb-5">
        <Col xs={12} md={6} lg={4}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <Card.Title>Total Cryptocurrencies</Card.Title>
              <h4>{millify(globalStats.total)}</h4>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <Card.Title>Total Exchanges</Card.Title>
              <h4>{millify(globalStats.totalExchanges)}</h4>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <Card.Title>Total Market Cap</Card.Title>
              <h4>{millify(globalStats.totalMarketCap)}</h4>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <Card.Title>Total 24h Volume</Card.Title>
              <h4>{millify(globalStats.total24hVolume)}</h4>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <Card.Title>Total Markets</Card.Title>
              <h4>{millify(globalStats.totalMarkets)}</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="home-heading-container d-flex justify-content-between align-items-center mb-3">
        <h2 className="home-title mb-0">Top 10 Cryptocurrencies in the world</h2>
        <h5 className="show-more mb-0">
          <Link to="/cryptocurrencies">Show More</Link>
        </h5>
      </div>

      <Cryptocurrencies simplified />

      <div className="home-heading-container d-flex justify-content-between align-items-center mt-5 mb-3">
        <h2 className="home-title mb-0">Latest Crypto News</h2>
        <h5 className="show-more mb-0">
          <Link to="/news">Show More</Link>
        </h5>
      </div>

      <News simplified />
    </>
  );
};

export default Homepage;