import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (url) => {
    const [data, setData] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const ws = useRef(null);

    useEffect(() => {
        const connect = () => {
            ws.current = new WebSocket(url);

            ws.current.onopen = () => {
                console.log('Connected to WebSocket');
                setIsConnected(true);
            };

            ws.current.onmessage = (event) => {
                try {
                    const parsed = JSON.parse(event.data);
                    // Assuming payload structure: { ts, telemetry, alerts, kpis, crisis_state }
                    setData(parsed);
                } catch (err) {
                    console.error('Failed to parse WS message', err);
                }
            };

            ws.current.onclose = () => {
                console.log('Disconnected. Reconnecting...');
                setIsConnected(false);
                setTimeout(connect, 3000); // Auto-reconnect
            };
        };

        connect();

        return () => {
            if (ws.current) ws.current.close();
        };
    }, [url]);

    return { data, isConnected };
};
