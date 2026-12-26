import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const WS_URL =
  import.meta.env.VITE_WS_URL || "http://localhost:8080/ws";

let stompClient = null;
const activeSubscriptions = new Map();

function ensureClient(onConnected) {
  if (stompClient?.connected) {
    onConnected?.();
    return stompClient;
  }

  if (stompClient?.active) {
    const prevConnect = stompClient.onConnect;
    stompClient.onConnect = (frame) => {
      prevConnect?.(frame);
      onConnected?.();
    };
    return stompClient;
  }

  stompClient = new Client({
    webSocketFactory: () => new SockJS(WS_URL),
    reconnectDelay: 5000,
    heartbeatIncoming: 10000,
    heartbeatOutgoing: 10000,
    onConnect: () => {
      onConnected?.();
    },
    onStompError: () => {
      // Fallback polling keeps chat synchronized if broker reports an error
    },
    onWebSocketError: () => {
      // Fallback polling handles connectivity drops cleanly
    },
  });

  stompClient.activate();
  return stompClient;
}

export function subscribeToTopic(topic, onMessage) {
  let sub = null;
  let cancelled = false;

  const doSubscribe = () => {
    if (cancelled || !stompClient?.connected) return;
    if (activeSubscriptions.has(topic)) {
      try {
        activeSubscriptions.get(topic).unsubscribe();
      } catch {
        // ignore
      }
    }
    sub = stompClient.subscribe(topic, (frame) => {
      try {
        const body = JSON.parse(frame.body);
        onMessage?.(body);
      } catch {
        // ignore malformed frames
      }
    });
    activeSubscriptions.set(topic, sub);
  };

  ensureClient(doSubscribe);

  return () => {
    cancelled = true;
    const existing = activeSubscriptions.get(topic);
    if (existing) {
      try {
        existing.unsubscribe();
      } catch {
        // ignore
      }
      activeSubscriptions.delete(topic);
    }
  };
}

export function disconnectWebSocket() {
  activeSubscriptions.clear();
  if (stompClient) {
    try {
      stompClient.deactivate();
    } catch {
      // ignore
    }
    stompClient = null;
  }
}
