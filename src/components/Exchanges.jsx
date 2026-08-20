import React from "react";
import { Table, Spinner, Alert } from "react-bootstrap";
import { useGetExchangesQuery } from "../services/exchangesApi";

const Exchange = () => {
  const { data, isFetching, error } = useGetExchangesQuery(20);

  if (isFetching) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger">
        Failed to load exchanges.
      </Alert>
    );
  }

  const exchanges = data || [];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Top Exchanges</h2>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Exchange</th>
            <th>Country</th>
            <th>24h Trade Volume (BTC)</th>
            <th>Trust Score</th>
          </tr>
        </thead>

        <tbody>
          {exchanges.map((exchange) => (
            <tr key={exchange.id}>
              <td>{exchange.trust_score_rank ?? "N/A"}</td>
              <td className="d-flex align-items-center gap-2">
                {exchange.image && (
                  <img
                    src={exchange.image}
                    alt={exchange.name}
                    style={{ width: "24px", height: "24px" }}
                  />
                )}
                <a href={exchange.url} target="_blank" rel="noreferrer">
                  {exchange.name}
                </a>
              </td>
              <td>{exchange.country || "N/A"}</td>
              <td>
                {Number(exchange.trade_volume_24h_btc).toLocaleString(
                  undefined,
                  { maximumFractionDigits: 0 }
                )}
              </td>
              <td>{exchange.trust_score ?? "N/A"} / 10</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Exchange;