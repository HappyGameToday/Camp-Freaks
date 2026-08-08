"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  body: string;
  senderId: string;
  senderName: string;
  createdAt: string;
}

const POLL_INTERVAL_MS = 3000;

export function ChatThreadClient({
  threadId,
  currentUserId,
  otherUserName,
  listingTitle,
  initialMessages,
}: {
  threadId: string;
  currentUserId: string;
  otherUserName: string;
  listingTitle?: string;
  initialMessages: Message[];
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    const interval = setInterval(async () => {
      const last = messagesRef.current[messagesRef.current.length - 1];
      const after = last ? `&after=${encodeURIComponent(last.createdAt)}` : "";
      const res = await fetch(`/api/chat/threads/${threadId}/messages?${after.replace(/^&/, "")}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.messages?.length) {
        setMessages((prev) => [...prev, ...data.messages]);
      }
    }, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [threadId]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    const body = draft.trim();
    if (!body) return;
    setSending(true);
    setDraft("");
    const res = await fetch(`/api/chat/threads/${threadId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body }),
    });
    setSending(false);
    if (res.ok) {
      const data = await res.json();
      setMessages((prev) => [...prev, data.message]);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-2xl flex-col px-4 py-6">
      <div className="mb-4 border-b pb-3">
        <h1 className="text-xl font-bold">{otherUserName}</h1>
        {listingTitle && (
          <p className="text-sm text-muted-foreground">About: {listingTitle}</p>
        )}
      </div>

      <div ref={messagesContainerRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto">
        {messages.map((m) => {
          const isMe = m.senderId === currentUserId;
          return (
            <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs rounded-lg px-3 py-2 text-sm ${
                  isMe ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
              >
                {m.body}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Type a message..."
        />
        <Button onClick={handleSend} disabled={sending || !draft.trim()}>
          <Send className="size-4" />
        </Button>
      </div>
    </div>
  );
}
