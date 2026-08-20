import { useState } from "react";
import { useParams } from "react-router-dom";
import HTMLReactParser from "html-react-parser";
import { millify } from "millify";

import { Row, Col, Form } from "react-bootstrap";

import {
  useGetCryptoDetailsQuery,
  useGetCryptoHistoryQuery,
} from "../services/cryptoApi";

import { LineChart } from "./LineChart";

import {
  CheckOutlined,
  DollarCircleOutlined,
  ExclamationCircleOutlined,
  FundOutlined,
  MoneyCollectOutlined,
  NumberOutlined,
  ReloadOutlined,
  ThunderboltOutlined,
  TrophyOutlined,
} from "@ant-design/icons";

const CryptoDetails = () => {
  const [timePeriod, setTimePeriod] = useState("7d");
  const { uuid } = useParams();

  const {
    data,
    isFetching,
    error,
  } = useGetCryptoDetailsQuery(uuid);

  const { data: coinHistory } = useGetCryptoHistoryQuery({
    coinId: uuid,
    timePeriod,
  });

  console.log("API Response:", data);
  console.log("Coin:", data?.data?.coin);
  console.log("Error:", error);

  const cryptoDetails = data?.data?.coin;

  if (isFetching) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  if (error) {
    return (
      <div className="container mt-5">
        <h3>Failed to load coin details.</h3>
        <pre>{JSON.stringify(error, null, 2)}</pre>
      </div>
    );
  }

  if (!cryptoDetails) {
    return (
      <div className="container mt-5">
        <h3>No coin data found.</h3>
      </div>
    );
  }

  const timePeriods = [
    "3h",
    "24h",
    "7d",
    "30d",
    "3m",
    "1y",
    "3y",
    "5y",
  ];

  const stats = [
    {
      title: "Current Price",
      value: `$${millify(Number(cryptoDetails.price || 0))}`,
      icon: <DollarCircleOutlined />,
    },
    {
      title: "Market Rank",
      value: cryptoDetails.rank ?? "N/A",
      icon: <NumberOutlined />,
    },
    {
      title: "24 Hour Volume",
      value: `$${millify(Number(cryptoDetails.volume || 0))}`,
      icon: <ThunderboltOutlined />,
    },
    {
      title: "Market Cap",
      value: `$${millify(Number(cryptoDetails.marketCap || 0))}`,
      icon: <FundOutlined />,
    },
    {
      title: "All-Time High",
      value: `$${millify(
        Number(cryptoDetails.allTimeHigh?.price || 0)
      )}`,
      icon: <TrophyOutlined />,
    },
  ];

  const genericStats = [
    {
      title: "Markets",
      value: cryptoDetails.numberOfMarkets ?? "N/A",
      icon: <FundOutlined />,
    },
    {
      title: "Exchanges",
      value: cryptoDetails.numberOfExchanges ?? "N/A",
      icon: <MoneyCollectOutlined />,
    },
    {
      title: "Approved Supply",
      value: cryptoDetails.supply?.confirmed ? "Yes" : "No",
      icon: <CheckOutlined />,
    },
    {
      title: "Total Supply",
      value: cryptoDetails.supply?.total
        ? millify(Number(cryptoDetails.supply.total))
        : "N/A",
      icon: <ExclamationCircleOutlined />,
    },
    {
      title: "Circulating Supply",
      value: cryptoDetails.supply?.circulating
        ? millify(Number(cryptoDetails.supply.circulating))
        : "N/A",
      icon: <ReloadOutlined />,
    },
  ];

  return (
    <div className="container my-4">

      <div className="text-center mb-4">
        <h2>
          {cryptoDetails.name} ({cryptoDetails.symbol}) Price
        </h2>

        <p>
          {cryptoDetails.name} live price in US Dollars. View value
          statistics, market cap, supply and trading information.
        </p>
      </div>

      <Form.Select
        className="mb-4"
        value={timePeriod}
        onChange={(e) => setTimePeriod(e.target.value)}
      >
        {timePeriods.map((period) => (
          <option key={period} value={period}>
            {period}
          </option>
        ))}
      </Form.Select>

      <LineChart
        coinHistory={coinHistory}
        currentPrice={cryptoDetails.price}
        coinName={cryptoDetails.name}
      />

      <Row className="mt-5">
        <Col md={6}>
          <h3>{cryptoDetails.name} Value Statistics</h3>
          <p>
            An overview showing the statistics of {cryptoDetails.name}.
          </p>

          {stats.map(({ icon, title, value }) => (
            <Row
              key={title}
              className="border-bottom py-3 align-items-center"
            >
              <Col className="d-flex align-items-center">
                <span className="me-2">{icon}</span>
                <span>{title}</span>
              </Col>

              <Col className="text-end">
                <strong>{value}</strong>
              </Col>
            </Row>
          ))}
        </Col>

        <Col md={6}>
          <h3>Other Statistics</h3>
          <p>
            An overview showing the statistics of all cryptocurrencies.
          </p>

          {genericStats.map(({ icon, title, value }) => (
            <Row
              key={title}
              className="border-bottom py-3 align-items-center"
            >
              <Col className="d-flex align-items-center">
                <span className="me-2">{icon}</span>
                <span>{title}</span>
              </Col>

              <Col className="text-end">
                <strong>{value}</strong>
              </Col>
            </Row>
          ))}
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={6}>
          <h3>What is {cryptoDetails.name}?</h3>

          <div>
            <p>{cryptoDetails.description || "No description available."}</p>
          </div>
        </Col>
        <Col md={6}>
          <h3>{cryptoDetails.name} Links</h3>

          {cryptoDetails.links?.length ? (
            cryptoDetails.links.map((link) => (
              <Row
                key={link.name}
                className="border-bottom py-3 align-items-center"
              >
                <Col>
                  <strong>{link.type}</strong>
                </Col>

                <Col className="text-end">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.name}
                  </a>
                </Col>
              </Row>
            ))
          ) : (
            <p>No links available.</p>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default CryptoDetails;