import { NextRequest, NextResponse } from "next/server";

const questions = [
  "Qual curso você faz, jovem aventureiro?",
  "E você gosta do seu curso?",
  "Está satisfeito com sua faculdade?",
  "Pretende trabalhar na área do seu curso?",
  "As matérias são difíceis para você?",
  "Se pudesse, faria outro curso?",
  "O que acha dos professores?",
  "Sente que está aprendendo bastante?",
  "Recomendaria seu curso para outra pessoa?",
  "Pensa em fazer pós-graduação no futuro?",
];

const finalMessage =
  "Obrigado por compartilhar sua jornada comigo, nobre viajante! Que os ventos do conhecimento guiem seu caminho.";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { currentQuestion } = body;

    const nextQuestion = currentQuestion + 1;

    // Simula delay de "digitando"
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (nextQuestion < questions.length) {
      return NextResponse.json({
        message: questions[nextQuestion],
        nextQuestion,
        finished: false,
      });
    } else {
      return NextResponse.json({
        message: finalMessage,
        nextQuestion,
        finished: true,
      });
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao processar mensagem" },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Retorna a primeira pergunta
  return NextResponse.json({
    message: questions[0],
    currentQuestion: 0,
    finished: false,
  });
}
