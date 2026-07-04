import { Injectable } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {

  private client: Client | null = null;

  connect(busId: number, callback: (data: any) => void): void {

    this.client = new Client({

      // Change this if your backend endpoint is different
      brokerURL: 'wss://bus-tracking-backend-production-4bb2.up.railway.app/ws',

      reconnectDelay: 5000,

      debug: (str) => {
        console.log(str);
      },

      onConnect: () => {

        console.log('✅ WebSocket Connected');

        this.client?.subscribe(
          `/topic/location/${busId}`,
          (message: IMessage) => {
            callback(JSON.parse(message.body));
          }
        );

      },

      onStompError: (frame) => {
        console.error('Broker Error:', frame.headers['message']);
        console.error(frame.body);
      },

      onWebSocketError: (event) => {
        console.error('WebSocket Error:', event);
      }

    });

    this.client.activate();
  }

  disconnect(): void {

    if (this.client) {
      this.client.deactivate();
      this.client = null;
    }

  }

}