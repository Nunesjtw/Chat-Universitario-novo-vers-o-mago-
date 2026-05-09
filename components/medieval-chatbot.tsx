"use client";

import { useState, useEffect, useRef } from "react";

interface Message {
  text: string;
  isUser: boolean;
}

export function MedievalChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [finished, setFinished] = useState(false);
  const chatBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Busca a primeira pergunta da API
    const fetchFirstQuestion = async () => {
      try {
        const response = await fetch("/api/chat");
        const data = await response.json();
        setMessages([{ text: data.message, isUser: false }]);
      } catch (error) {
        setMessages([{ text: "Erro ao conectar com o mago...", isUser: false }]);
      }
    };

    setTimeout(fetchFirstQuestion, 800);
  }, []);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (input.trim() === "" || isTyping || finished) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { text: userMessage, isUser: true }]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          currentQuestion,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [...prev, { text: data.message, isUser: false }]);
      setCurrentQuestion(data.nextQuestion);
      setFinished(data.finished);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { text: "O mago perdeu a conexão mágica...", isUser: false },
      ]);
    }

    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Card do Chat */}
      <div className="medieval-card rounded-lg overflow-hidden">
        {/* Header do Chat */}
        <div className="relative px-6 py-4 border-b border-gold/20 bg-charcoal-light/50">
          <div className="flex items-center gap-4">
            {/* Avatar do Mago */}
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/30 to-wine/30 border-2 border-gold/50 flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 64 64"
                  className="w-12 h-12 text-gold"
                  fill="currentColor"
                >
                  {/* Chapeu do Mago */}
                  <path d="M32 4 L44 28 L20 28 Z" className="fill-wine" />
                  <path
                    d="M32 4 L44 28 L20 28 Z"
                    className="fill-gold/20"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  {/* Rosto */}
                  <circle cx="32" cy="38" r="12" className="fill-parchment/80" />
                  {/* Barba */}
                  <path
                    d="M24 42 Q32 58 40 42"
                    className="fill-parchment/40"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  {/* Olhos */}
                  <circle cx="28" cy="36" r="2" className="fill-wine" />
                  <circle cx="36" cy="36" r="2" className="fill-wine" />
                  {/* Estrela no chapeu */}
                  <path
                    d="M32 10 L33 14 L37 14 L34 17 L35 21 L32 18 L29 21 L30 17 L27 14 L31 14 Z"
                    className="fill-gold animate-flicker"
                  />
                </svg>
              </div>
              {/* Indicador Online */}
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-charcoal animate-pulse" />
            </div>

            <div>
              <h2 className="font-serif text-xl text-gold font-semibold">
                Rango, o Mago
              </h2>
              <p className="text-sm text-parchment/60">
                Guardiao do Conhecimento
              </p>
            </div>
          </div>

          {/* Ornamento */}
          <div className="absolute top-2 right-2 text-gold/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14 8L20 8L15 12L17 18L12 14L7 18L9 12L4 8L10 8Z" />
            </svg>
          </div>
        </div>

        {/* Area de Mensagens */}
        <div
          ref={chatBoxRef}
          className="h-96 overflow-y-auto p-4 space-y-4 scrollbar-medieval"
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-lg ${
                  msg.isUser
                    ? "bg-wine/40 border border-wine/50 text-parchment"
                    : "bg-charcoal-light/60 border border-gold/30 text-parchment"
                }`}
              >
                {!msg.isUser && (
                  <span className="text-xs text-gold/70 font-serif block mb-1">
                    Rango
                  </span>
                )}
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-charcoal-light/60 border border-gold/30 px-4 py-3 rounded-lg">
                <span className="text-xs text-gold/70 font-serif block mb-1">
                  Rango
                </span>
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gold/60 rounded-full animate-bounce" />
                  <span
                    className="w-2 h-2 bg-gold/60 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <span
                    className="w-2 h-2 bg-gold/60 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gold/20 bg-charcoal-light/30">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escreva sua resposta..."
              disabled={finished}
              className="flex-1 bg-charcoal/80 border border-gold/30 rounded-lg px-4 py-3 text-parchment placeholder:text-parchment/40 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <button
              onClick={sendMessage}
              disabled={finished || isTyping}
              className="medieval-button px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2" />
              </svg>
            </button>
          </div>

          {finished && (
            <p className="text-center text-gold/60 text-sm mt-3 font-serif">
              A consulta foi concluida. Que sua jornada seja prospera!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
