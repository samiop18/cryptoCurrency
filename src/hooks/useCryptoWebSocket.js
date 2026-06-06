import { useState, useEffect, useRef } from 'react';

const STREAMS = ['btcusdt@ticker', 'ethusdt@ticker', 'solusdt@ticker'];
const WS_URL = `wss://stream.binance.com:9443/ws/${STREAMS.join('/')}`;

export const useCryptoWebSocket = () => {
  const [data, setData] = useState({
    BTCUSDT: { price: 0, change: 0, percent: 0, status: 'neutral' },
    ETHUSDT: { price: 0, change: 0, percent: 0, status: 'neutral' },
    SOLUSDT: { price: 0, change: 0, percent: 0, status: 'neutral' },
  });

  const wsRef = useRef(null);

  useEffect(() => {
    wsRef.current = new WebSocket(WS_URL);

    wsRef.current.onmessage = (event) => {
      const payload = JSON.parse(event.data);
      const symbol = payload.s; // e.g. "BTCUSDT"
      const currentPrice = parseFloat(payload.c);
      const priceChange = parseFloat(payload.p);
      const percentChange = parseFloat(payload.P);

      setData((prevData) => {
        const prevPrice = prevData[symbol]?.price || currentPrice;
        let status = 'neutral';
        
        if (currentPrice > prevPrice) {
          status = 'up';
        } else if (currentPrice < prevPrice) {
          status = 'down';
        }

        return {
          ...prevData,
          [symbol]: {
            price: currentPrice,
            change: priceChange,
            percent: percentChange,
            status,
          },
        };
      });
    };

    wsRef.current.onerror = (error) => {
      console.error('WebSocket Error:', error);
    };

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return data;
};
