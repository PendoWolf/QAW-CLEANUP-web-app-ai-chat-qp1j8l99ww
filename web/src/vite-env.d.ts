/// <reference types="vite/client" />

// The Pendo agent, when the Pendo install snippet has loaded it on the page.
interface Window {
  pendo?: {
    trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
