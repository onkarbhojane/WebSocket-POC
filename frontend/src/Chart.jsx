import React, { useEffect, useRef } from "react";
import {
  createChart,
  CandlestickSeries,
} from "lightweight-charts";

const InfiniteChart = () => {
  const chartContainerRef = useRef(null);

  useEffect(() => {
    let randomFactor = 25 + Math.random() * 25;

    const samplePoint = (i) =>
      i *
        (0.5 +
          Math.sin(i / 10) * 0.2 +
          Math.sin(i / 20) * 0.4 +
          Math.sin(i / randomFactor) * 0.8 +
          Math.sin(i / 500) * 0.5) +
      200;

    function generateLineData(numberOfPoints = 500, endDate) {
      randomFactor = 25 + Math.random() * 25;

      const res = [];

      const date =
        endDate || new Date(Date.UTC(2018, 0, 1));

      date.setUTCDate(
        date.getUTCDate() - numberOfPoints - 1
      );

      for (let i = 0; i < numberOfPoints; i++) {
        const time = date.getTime() / 1000;
        const value = samplePoint(i);

        res.push({
          time,
          value,
        });

        date.setUTCDate(date.getUTCDate() + 1);
      }

      return res;
    }

    function randomNumber(min, max) {
      return Math.random() * (max - min) + min;
    }

    function randomBar(lastClose) {
      const open = +randomNumber(
        lastClose * 0.95,
        lastClose * 1.05
      ).toFixed(2);

      const close = +randomNumber(
        open * 0.95,
        open * 1.05
      ).toFixed(2);

      const high = +randomNumber(
        Math.max(open, close),
        Math.max(open, close) * 1.1
      ).toFixed(2);

      const low = +randomNumber(
        Math.min(open, close) * 0.9,
        Math.min(open, close)
      ).toFixed(2);

      return {
        open,
        high,
        low,
        close,
      };
    }

    function generateCandleData(
      numberOfPoints = 250,
      endDate
    ) {
      const lineData = generateLineData(
        numberOfPoints,
        endDate
      );

      let lastClose = lineData[0].value;

      return lineData.map((d) => {
        const candle = randomBar(lastClose);

        lastClose = candle.close;

        return {
          time: d.time,
          low: candle.low,
          high: candle.high,
          open: candle.open,
          close: candle.close,
        };
      });
    }

    class Datafeed {
      constructor() {
        this._earliestDate = new Date(
          Date.UTC(2018, 0, 1)
        );

        this._data = [];
      }

      getBars(numberOfExtraBars) {
        const historicalData =
          generateCandleData(
            numberOfExtraBars,
            this._earliestDate
          );

        this._data = [
          ...historicalData,
          ...this._data,
        ];

        this._earliestDate = new Date(
          historicalData[0].time * 1000
        );

        return this._data;
      }
    }

    // Create chart
    const chart = createChart(
      chartContainerRef.current,
      {
        width:
          chartContainerRef.current.clientWidth,
        height: 500,

        layout: {
          textColor: "black",
          background: {
            type: "solid",
            color: "white",
          },
        },

        grid: {
          vertLines: {
            color: "#f0f3fa",
          },
          horzLines: {
            color: "#f0f3fa",
          },
        },
      }
    );

    const series = chart.addSeries(
      CandlestickSeries,
      {
        upColor: "#26a69a",
        downColor: "#ef5350",
        borderVisible: false,
        wickUpColor: "#26a69a",
        wickDownColor: "#ef5350",
      }
    );

    const datafeed = new Datafeed();

    series.setData(
      datafeed.getBars(200)
    );

    chart
      .timeScale()
      .subscribeVisibleLogicalRangeChange(
        (logicalRange) => {
          if (
            logicalRange &&
            logicalRange.from < 10
          ) {
            const barsToLoad =
              Math.round(
                50 - logicalRange.from
              );

            const data =
              datafeed.getBars(
                barsToLoad
              );

            setTimeout(() => {
              series.setData(data);
            }, 250);
          }
        }
      );

    // Resize handling
    const handleResize = () => {
      chart.applyOptions({
        width:
          chartContainerRef.current
            .clientWidth,
      });
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );

      chart.remove();
    };
  }, []);

  return (
    <div
      ref={chartContainerRef}
      style={{
        width: "100%",
        height: "500px",
      }}
    />
  );
};

export default InfiniteChart;