import { millify } from 'millify';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Row, Col, Form, Spinner } from 'react-bootstrap';
import { useGetCryptosQuery } from '../services/cryptoApi';

const Cryptocurrencies = ({ simplified }) => {
  const count = simplified ? 10 : 100;
  const { data: cryptosList, isFetching,error } = useGetCryptosQuery(count);

  const [cryptos, setCryptos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const coins = cryptosList?.data?.coins || [];

    const filteredData = coins.filter((coin) =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setCryptos(filteredData);
  }, [cryptosList, searchTerm]);
  console.log(cryptos)
  if (isFetching) {
    return (
      <div className="text-center my-4">
        <Spinner animation="border" />
      </div>
    );
  }
  if(error)return <div>Failed to load cryptocurrencies</div>;
  console.log(cryptos)
  return (
    <>
      {!simplified && (
        <div className="search-crypto mb-4">
          <Form.Control
            type="text"
            placeholder="Search Cryptocurrency"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      )}

      <Row className="g-4 crypto-card-container">
        {cryptos?.map((coin,i) => (
          <Col xs={12} sm={6} lg={3} key={coin.uuid}>
            {console.log(coin)}
            <Link
              to={`/crypto/${coin.uuid}`}
              className="text-decoration-none text-dark"
            >
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <Card.Title className="mb-0 fs-6">
                      {coin.rank}. {coin.name}
                    </Card.Title>
                    <img
                      className="crypto-image"
                      src={coin.iconUrl}
                      alt={coin.name}
                      style={{ width: '35px', height: '35px' }}
                    />
                  </div>

                  <p>Price: {millify(coin.price)}</p>
                  <p>Market Cap: {millify(coin.marketCap)}</p>
                  <p>Daily Change: {coin.change}%</p>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default Cryptocurrencies;


