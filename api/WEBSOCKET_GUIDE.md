# WebSocket Guide

## Overview

Optimus Pryme uses WebSocket connections for the Grok AI Chat feature, enabling real-time streaming responses from the LangChain agent.

## Connection

```
ws://localhost:8000/ws/chat
```

## Message Protocol

### Client → Server
```json
{
  "message": "Why is my ACoS high on ASIN B08X...",
  "context_asin": "B08XYZABC"
}
```

### Server → Client (Streaming)
```json
{
  "type": "token",
  "content": "Your ACoS increased because..."
}
```

### Server → Client (Complete)
```json
{
  "type": "complete",
  "id": "msg_123",
  "sender": "grok",
  "content": "Full response text...",
  "timestamp": "2026-06-15T10:00:00Z"
}
```

## Architecture

```
Browser → WebSocket → FastAPI → LangChain Agent → OpenRouter API
                                      ↕
                                 MCP Tools (Campaign data, Analytics)
```

- One LangChain agent instance is created per WebSocket connection
- Agent has access to MCP tools for querying campaign data
- Responses are streamed token-by-token for a responsive UI
- Connection auto-reconnects on disconnect

## Frontend Integration

```typescript
const ws = new WebSocket('ws://localhost:8000/ws/chat');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'token') {
    appendToChat(data.content);
  } else if (data.type === 'complete') {
    finalizeMessage(data);
  }
};

ws.send(JSON.stringify({
  message: "Analyze my top campaigns",
  context_asin: "B08XYZABC"
}));
```
