"use client";
import Link from "next/link";
import { Sparkles, X, Send } from "lucide-react";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
export default function Assistant() {
  const [reply, set] = useState(""),
    [pending, wait] = useState(false),
    [query, ask] = useState("");
  async function send(q: string) {
    wait(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        body: JSON.stringify({ query: q }),
        headers: { "Content-Type": "application/json" },
      });
      set((await res.json()).message);
      ask("");
    } catch {
      set("Connection failed. Please retry.");
    } finally {
      wait(false);
    }
  }
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className="assistant"
        aria-label="Ask portfolio assistant"
      >
        <Sparkles size={23} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="chat panel">
          <div className="row">
            <Dialog.Title>Portfolio assistant</Dialog.Title>
            <Dialog.Close className="icon" aria-label="Close">
              <X size={18} />
            </Dialog.Close>
          </div>
          <Dialog.Description>
            Ask about Praveen’s work. Answers come from a local FAQ.
          </Dialog.Description>
          <div className="filters">
            {["AI projects", "Skills", "Availability", "Contact"].map((q) => (
              <button key={q} disabled={pending} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
          <p role="status">{pending ? "Looking up…" : reply}</p>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(query);
            }}
          >
            <input
              minLength={2}
              maxLength={240}
              required
              aria-label="Question"
              placeholder="Ask a question…"
              value={query}
              onChange={(e) => ask(e.target.value)}
            />
            <button
              className="icon"
              disabled={pending}
              aria-label="Send question"
            >
              <Send size={18} />
            </button>
          </form>
          <Dialog.Close asChild>
            <Link href="/#contact">Go to contact ↗</Link>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
