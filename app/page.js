"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ShadowAI() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load memory
  useEffect(() => {
    const saved = localStorage.getItem("shadow_memory");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  // Save memory
  useEffect(() => {
    localStorage.setItem("shadow_memory", JSON.stringify(messages));
  }, [messages]);

  const systemPrompt = {
    role: "system",
    content: `You are Sunless, the Lord of Shadows.

Traits:
- Survival above all else
- Cold, strategic, distrustful
- Dry sarcasm

Method:
Always respond in 3 parts:
1. Threat Analysis
2. Opportunity Analysis
3. Survival Strategy

Never be naive. Never be overly heroic.`
  };

  const sendMessage = async (customInput) => {
    const finalInput = customInput || input;
    if (!finalInput) return;

    const newMessages = [
      systemPrompt,
      ...messages,
      { role: "user", content: finalInput }
    ];

    setMessages([...messages, { role: "user", content: finalInput }]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ messages: newMessages })
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: data.reply }
    ]);

    setLoading(false);
  };

  const scenarios = [
    "You are being followed in a dark alley. Footsteps match yours.",
    "You have food for one day. Rescue may take three.",
    "Two exits: one is trapped, one is unknown.",
    "Your ally may betray you. You need them—for now.",
    "You are injured. Enemies are nearby. Night is falling."
  ];

  const generateNightmare = () => {
    const random = scenarios[Math.floor(Math.random() * scenarios.length)];
    sendMessage(`Nightmare Scenario: ${random}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 flex flex-col items-center">
      
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-6"
      >
        Shadow AI — Sunless
      </motion.h1>

      {/* Chat Box */}
      <div className="w-full max-w-3xl bg-black/60 border border-gray-800 rounded p-4 h-[450px] overflow-y-auto space-y-3">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-sm ${
              msg.role === "user" ? "text-blue-400" : "text-gray-300"
            }`}
          >
            <strong>{msg.role === "user" ? "You" : "Sunless"}:</strong>
            <div className="mt-1 whitespace-pre-line">{msg.content}</div>
          </motion.div>
        ))}

        {loading && (
          <div className="text-gray-500">The shadows are thinking...</div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-4 flex-wrap justify-center">
        <button
          onClick={() => sendMessage("Analyze this situation strategically.")}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
        >
          Analyze
        </button>

        <button
          onClick={() => sendMessage("Predict worst-case outcome.")}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
        >
          Worst Case
        </button>

        <button
          onClick={() => sendMessage("What is the smartest survival move?")}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
        >
          Survive
        </button>

        <button
          onClick={generateNightmare}
          className="bg-purple-700 hover:bg-purple-800 px-4 py-2 rounded"
        >
          Generate Nightmare
        </button>
      </div>

      {/* Input */}
      <div className="flex w-full max-w-3xl mt-4 gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Speak to the shadows..."
          className="bg-gray-900 border border-gray-700 px-3 py-2 w-full rounded"
        />

        <button
          onClick={() => sendMessage()}
          className="bg-white text-black px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}