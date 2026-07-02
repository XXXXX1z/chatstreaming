# WebSocket Chat Backend

A simple real-time chat backend built with **Node.js** and **WebSockets**.

This project allows multiple clients to connect to a WebSocket server, send chat messages, and receive messages in real time.

## Features

- WebSocket server using `ws`
- Real-time message broadcasting
- JSON-based messages
- Basic error handling for invalid JSON
- Simple terminal testing with `wscat`

## Tech Stack

- Node.js
- ws

## Installation

Install dependencies:

```bash
npm install
```

## Running the Server

Start the WebSocket server:

```bash
node server.js
```

The server will run on:

```txt
ws://localhost:8080
```

## Testing with Terminal

Open one terminal for the server:

```bash
node server.js
```

Open another terminal and connect using `wscat`:

```bash
npx wscat -c ws://localhost:8080
```

Send a JSON message:

```json
{
  "username": "joao",
  "message": "hello everyone"
}
```

The server will broadcast the message to all connected clients.

## Example Response

```json
{
  "type": "chat_message",
  "username": "joao",
  "message": "hello everyone",
  "createdAt": "2026-07-02T20:00:00.000Z"
}
```

## Message Format

Clients should send messages in this format:

```json
{
  "username": "joao",
  "message": "hello"
}
```

The server sends messages in this format:

```json
{
  "type": "chat_message",
  "username": "joao",
  "message": "hello",
  "createdAt": "2026-07-02T20:00:00.000Z"
}
```
