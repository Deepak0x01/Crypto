import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Row, Col } from "react-bootstrap";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const LineChart = ({ coinHistory, currentPrice, coinName }) => {
  const coinPrice = [];
  const coinTimestamp = [];

  if (coinHistory?.data?.history) {
    for (let i = coinHistory.data.history.length - 1; i >= 0; i--) {
      coinPrice.push(Number(coinHistory.data.history[i].price));

      coinTimestamp.push(
        new Date(
          coinHistory.data.history[i].timestamp * 1000
        ).toLocaleDateString("en-US", {
          month: "2-digit",
          day: "2-digit",
          year: "2-digit",
        })
      );
    }
  }

  const data = {
    labels: coinTimestamp,
    datasets: [
      {
        label: "Price in USD",
        data: coinPrice,
        borderColor: "#0071BD",
        backgroundColor: "#0071BD",
        borderWidth: 2.5,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHitRadius: 10,
        tension: 0.25,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      mode: "index",
      intersect: false,
    },

    plugins: {
      legend: {
        display: true,
        position: "top",
      },

      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          label: (context) =>
            `Price: $${Number(context.parsed.y).toLocaleString()}`,
        },
      },
    },

    scales: {
      x: {
        grid: {
          color: "#ececec",
        },
        ticks: {
          color: "#777",
          autoSkip: true,
          maxTicksLimit: 12,
          maxRotation: 60,
          minRotation: 60,
          font: {
            size: 10,
          },
        },
      },

      y: {
        grid: {
          color: "#ececec",
        },
        ticks: {
          color: "#777",
          callback: (value) => "$" + Number(value).toLocaleString(),
        },
      },
    },
  };

  return (
    <>
      <Row className="align-items-center justify-content-between mb-4">
        <Col md={6}>
          <h2 className="text-primary mb-0">
            {coinName} Price Chart
          </h2>
        </Col>

        <Col md={6} className="text-md-end mt-3 mt-md-0">
          <h5
            className="mb-1"
            style={{
              color:
                Number(coinHistory?.data?.change) >= 0
                  ? "green"
                  : "red",
            }}
          >
            {coinHistory?.data?.change}%
          </h5>

          <h5 className="mb-0">
            Current {coinName} Price: $
            {Number(currentPrice).toLocaleString()}
          </h5>
        </Col>
      </Row>

      <div
        className="bg-white rounded shadow-sm p-4"
        style={{ height: "500px" }}
      >
        <Line data={data} options={options} />
      </div>
    </>
  );
};

export default LineChart;