import { Response } from 'express';

export interface SSEClient {
  id: string;
  response: Response;
  isAdmin: boolean;
}

class SSEManager {
  private clients: Map<string, SSEClient> = new Map();
  private adminClients: Set<string> = new Set();

  addClient(id: string, response: Response, isAdmin: boolean = false) {
    response.setHeader('Content-Type', 'text/event-stream');
    response.setHeader('Cache-Control', 'no-cache');
    response.setHeader('Connection', 'keep-alive');
    response.setHeader('X-Accel-Buffering', 'no');

    this.clients.set(id, { id, response, isAdmin });
    if (isAdmin) {
      this.adminClients.add(id);
    }

    // Send initial connection message
    this.sendToClient(id, { type: 'connected', data: { id } });

    // Handle client disconnect
    response.on('close', () => {
      this.removeClient(id);
    });
  }

  removeClient(id: string) {
    this.clients.delete(id);
    this.adminClients.delete(id);
  }

  sendToClient(clientId: string, event: { type: string; data: any }) {
    const client = this.clients.get(clientId);
    if (!client) return;

    try {
      client.response.write(`data: ${JSON.stringify(event)}\n\n`);
    } catch (error) {
      console.error('Error sending SSE to client:', error);
      this.removeClient(clientId);
    }
  }

  broadcast(event: { type: string; data: any }, adminOnly: boolean = false) {
    const targets = adminOnly
      ? Array.from(this.adminClients)
      : Array.from(this.clients.keys());

    targets.forEach((clientId) => {
      this.sendToClient(clientId, event);
    });
  }

  getClientCount(): number {
    return this.clients.size;
  }
}

export const sseManager = new SSEManager();

