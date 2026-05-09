// Estado do chat
let questionIndex = 0;
let answers = [];
let isComplete = false;

// Elementos do DOM
const messagesContainer = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

// Criar partículas de brasa
function createEmbers() {
  const emberContainer = document.getElementById('embers');
  const emberCount = 30;

  for (let i = 0; i < emberCount; i++) {
    const ember = document.createElement('div');
    ember.className = 'ember';
    ember.style.left = Math.random() * 100 + '%';
    ember.style.animationDuration = (Math.random() * 8 + 6) + 's';
    ember.style.animationDelay = (Math.random() * 10) + 's';
    ember.style.width = (Math.random() * 4 + 2) + 'px';
    ember.style.height = ember.style.width;
    emberContainer.appendChild(ember);
  }
}

// Adicionar mensagem ao chat
function addMessage(text, isBot) {
  const message = document.createElement('div');
  message.className = `message ${isBot ? 'message-bot' : 'message-user'}`;
  message.textContent = text;
  messagesContainer.appendChild(message);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Mostrar indicador de digitando
function showTyping() {
  const typing = document.createElement('div');
  typing.className = 'typing-indicator';
  typing.id = 'typing';
  typing.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;
  messagesContainer.appendChild(typing);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Remover indicador de digitando
function hideTyping() {
  const typing = document.getElementById('typing');
  if (typing) {
    typing.remove();
  }
}

// Buscar primeira pergunta
async function startChat() {
  showTyping();
  
  try {
    const response = await fetch('/api/chat');
    const data = await response.json();
    
    setTimeout(() => {
      hideTyping();
      addMessage(data.message, true);
      questionIndex = data.questionIndex;
    }, 1000);
  } catch (error) {
    hideTyping();
    addMessage('Os astros estão desalinhados... Tente novamente mais tarde.', true);
  }
}

// Enviar mensagem
async function sendMessage(userMessage) {
  if (isComplete || !userMessage.trim()) return;

  // Mostrar mensagem do usuário
  addMessage(userMessage, false);
  messageInput.value = '';
  sendButton.disabled = true;

  // Mostrar digitando
  showTyping();

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        questionIndex,
        answer: userMessage,
        answers
      }),
    });

    const data = await response.json();

    setTimeout(() => {
      hideTyping();
      addMessage(data.message, true);

      if (data.isComplete) {
        isComplete = true;
        messageInput.disabled = true;
        messageInput.placeholder = 'Consulta encerrada';
      } else {
        questionIndex = data.questionIndex;
        answers = data.answers;
      }

      sendButton.disabled = false;
    }, 1500);

  } catch (error) {
    hideTyping();
    addMessage('Os astros estão desalinhados... Tente novamente.', true);
    sendButton.disabled = false;
  }
}

// Event listeners
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendMessage(messageInput.value);
});

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  createEmbers();
  startChat();
});
