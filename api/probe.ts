/* TEMPORARY experiment: measures how Vercel routes WebSocket connections.
   Removed before this branch is ready for review. */
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { WebSocketServer } from 'ws';

const instance = randomUUID().slice(0, 8);
const bootAt = Date.now();

const server = http.createServer((_req, res) => {
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ instance, upSec: Math.round((Date.now() - bootAt) / 1000), clients: wss.clients.size }));
});
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ t: 'hello', instance, upSec: Math.round((Date.now() - bootAt) / 1000), clients: wss.clients.size }));
  ws.on('message', (data) => {
    for (const c of wss.clients) c.send(JSON.stringify({ t: 'relay', instance, data: data.toString() }));
  });
});

export default server;
