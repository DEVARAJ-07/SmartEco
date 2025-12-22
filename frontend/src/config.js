// Dynamic configuration for API and WebSocket
const HOST = window.location.hostname;
const PORT = 8000; // Backend port

export const API_BASE_URL = `http://${HOST}:${PORT}`;
export const WS_URL = `ws://${HOST}:${PORT}/ws`;

console.log(`Configured API: ${API_BASE_URL}`);
