import { EmberParticles } from "@/components/ember-particles";
import { FogEffect } from "@/components/fog-effect";
import { MedievalChatbot } from "@/components/medieval-chatbot";

export default function Home() {
  return (
    <main className="min-h-screen bg-charcoal relative overflow-hidden">
      {/* Efeitos Atmosféricos */}
      <EmberParticles />
      <FogEffect />

      {/* Gradient de fundo */}
      <div className="fixed inset-0 bg-gradient-to-b from-charcoal via-charcoal-light/20 to-charcoal pointer-events-none" />

      {/* Conteúdo Principal */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <svg
              className="w-8 h-8 text-gold animate-flicker"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14 8L20 8L15 12L17 18L12 14L7 18L9 12L4 8L10 8Z" />
            </svg>
            <h1 className="font-serif text-3xl md:text-4xl text-gold font-bold tracking-wide">
              O Oráculo
            </h1>
            <svg
              className="w-8 h-8 text-gold animate-flicker"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14 8L20 8L15 12L17 18L12 14L7 18L9 12L4 8L10 8Z" />
            </svg>
          </div>
          <p className="text-parchment/60 max-w-md mx-auto">
            Responda às perguntas do sábio mago Rango e compartilhe sua jornada
            acadêmica
          </p>
        </div>

        {/* Chatbot */}
        <MedievalChatbot />

        {/* Footer simples */}
        <div className="mt-8 text-center">
          <p className="text-parchment/40 text-sm font-serif">
            Forjado com magia ancestral
          </p>
        </div>
      </div>
    </main>
  );
}
