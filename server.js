const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para JSON e arquivos estáticos
app.use(express.json());
app.use(express.static('public'));

// Perguntas do questionário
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

// Gerar resposta final baseada nas respostas
function generateFinalResponse(answers) {
  const curso = answers[0] || "seu curso";
  const positiveKeywords = ["sim", "gosto", "amo", "adoro", "muito", "bastante", "otimo", "excelente", "bom", "legal"];
  
  let positiveCount = 0;
  answers.slice(1).forEach(answer => {
    const lowerAnswer = answer.toLowerCase();
    if (positiveKeywords.some(keyword => lowerAnswer.includes(keyword))) {
      positiveCount++;
    }
  });

  if (positiveCount >= 6) {
    return `Pelos astros! Vejo que ${curso} é verdadeiramente sua vocação, jovem aventureiro! As estrelas sorriem para ti, e os ventos do destino sopram a teu favor. Continue nessa jornada gloriosa, pois grandes conquistas te aguardam no horizonte! Que a magia do conhecimento sempre ilumine seu caminho.`;
  } else if (positiveCount >= 3) {
    return `Interessante, jovem viajante... Percebo que sua jornada em ${curso} tem seus altos e baixos, como toda grande aventura. Os sábios dizem que é nos desafios que forjamos nossa força. Reflita sobre o que realmente faz seu coração arder, e siga esse chamado com coragem!`;
  } else {
    return `Hmm, as runas revelam um caminho turbulento em ${curso}, jovem alma... Mas não tema! Muitos grandes heróis encontraram seu verdadeiro propósito após trilhar caminhos inesperados. Talvez seja hora de consultar os oráculos internos e descobrir qual magia realmente habita em seu coração.`;
  }
}

// API: Primeira pergunta
app.get('/api/chat', (req, res) => {
  res.json({
    message: questions[0],
    questionIndex: 0,
    totalQuestions: questions.length
  });
});

// API: Processar respostas
app.post('/api/chat', (req, res) => {
  const { questionIndex, answer, answers } = req.body;
  
  const updatedAnswers = [...(answers || []), answer];
  const nextIndex = questionIndex + 1;

  if (nextIndex < questions.length) {
    res.json({
      message: questions[nextIndex],
      questionIndex: nextIndex,
      answers: updatedAnswers,
      isComplete: false
    });
  } else {
    res.json({
      message: generateFinalResponse(updatedAnswers),
      isComplete: true,
      answers: updatedAnswers
    });
  }
});

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
