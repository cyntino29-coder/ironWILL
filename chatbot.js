// Simple Chatbot Component for Ironwill Website

// Create chatbot HTML elements
function createChatbot() {
  const chatbotHTML = `
    <style>
      .wave {
        animation: wave 1s ease-in-out;
      }
      @keyframes wave {
        0%, 100% { transform: rotate(0deg) scale(1); }
        25% { transform: rotate(-15deg) scale(1.1); }
        50% { transform: rotate(15deg) scale(1.1); }
        75% { transform: rotate(-10deg) scale(1.1); }
      }
    </style>
    <div id="chatbot-container" style="
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 350px;
      height: 500px;
      background: white;
      border-radius: 10px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      display: none;
      flex-direction: column;
      z-index: 1000;
      font-family: Arial, sans-serif;
    ">
      <div id="chatbot-header" style="
        background: linear-gradient(90deg, #0057d8, #00a6ff);
        color: white;
        padding: 15px;
        border-radius: 10px 10px 0 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
      ">
        <span>🤖 ironWILL Assistant</span>
        <button id="chatbot-close" style="
          background: none;
          border: none;
          color: white;
          font-size: 20px;
          cursor: pointer;
        ">×</button>
      </div>
      <div id="chatbot-messages" style="
        flex: 1;
        padding: 15px;
        overflow-y: auto;
        background: #f9f9f9;
      ">
        <div style="margin-bottom: 10px;">
          <strong>🤖 ironWILL Assistant:</strong> 👋 Hello! How can I help you today?
        </div>
      </div>
      <div id="chatbot-input" style="
        padding: 15px;
        border-top: 1px solid #ddd;
        display: flex;
      ">
        <input type="text" id="chatbot-text" placeholder="Type your message..." style="
          flex: 1;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
          margin-right: 10px;
        ">
        <button id="chatbot-send" style="
          background: #0057d8;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
        ">Send</button>
      </div>
    </div>
    <button id="chatbot-toggle" style="
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 60px;
      height: 60px;
      background: linear-gradient(90deg, #0057d8, #00a6ff);
      color: white;
      border: none;
      border-radius: 50%;
      font-size: 24px;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      z-index: 1001;
    ">🤖</button>
  `;

  document.body.insertAdjacentHTML('beforeend', chatbotHTML);

  // Event listeners
  document.getElementById('chatbot-toggle').addEventListener('click', toggleChatbot);
  document.getElementById('chatbot-close').addEventListener('click', toggleChatbot);
  document.getElementById('chatbot-send').addEventListener('click', sendMessage);
  document.getElementById('chatbot-text').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
}

function toggleChatbot() {
  const container = document.getElementById('chatbot-container');
  const toggle = document.getElementById('chatbot-toggle');
  if (container.style.display === 'none' || container.style.display === '') {
    container.style.display = 'flex';
    toggle.style.display = 'none';
    // Add wave animation
    toggle.classList.add('wave');
    setTimeout(() => {
      toggle.classList.remove('wave');
    }, 1000);
  } else {
    container.style.display = 'none';
    toggle.style.display = 'block';
  }
}

function sendMessage() {
  const input = document.getElementById('chatbot-text');
  const message = input.value.trim();
  if (message === '') return;

  addMessage('You', message);
  input.value = '';

  // Simple response logic
  setTimeout(() => {
    const response = getResponse(message);
    addMessage('ironWILL Assistant', response);
  }, 500);
}

function addMessage(sender, message) {
  const messages = document.getElementById('chatbot-messages');
  const messageDiv = document.createElement('div');
  messageDiv.style.marginBottom = '10px';
  const emoji = sender === 'ironWILL Assistant' ? '🤖' : '';
  messageDiv.innerHTML = `<strong>${emoji} ${sender}:</strong> ${message}`;
  messages.appendChild(messageDiv);
  messages.scrollTop = messages.scrollHeight;
}

function getResponse(message) {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return '👋 Hello! Welcome to ironWILL. How can I assist you with skills development or employment equity?';
  } else if (lowerMessage.includes('what is ironwill') || lowerMessage.includes('about ironwill') || lowerMessage.includes('who are you')) {
    return 'ironWILL is passionate about helping organisations unlock potential through people, technology, and smart compliance systems. We simplify workforce compliance while creating opportunities for growth. Our vision is to become a trusted partner in workforce transformation by making skills development and employment equity more strategic, effective, and accessible. Learn more on our <a href="about.html">About</a> page.';
  } else if (lowerMessage.includes('services') || lowerMessage.includes('what do you offer') || lowerMessage.includes('what services')) {
    return 'We offer professional solutions including: <br>- Skills Development: Support with workplace skills plans, annual training reports, learnerships, and development strategies.<br>- Employment Equity: Assistance with planning, reporting, analysis, and compliance support.<br>- Training Solutions: Custom training programmes to equip teams with practical skills.<br>- Compliance Consulting: Structured systems and expert guidance to reduce audit stress. Check out our <a href="services.html">Services</a> page for more details.';
  } else if (lowerMessage.includes('team') || lowerMessage.includes('who is on your team') || lowerMessage.includes('meet the team')) {
    return 'Meet our dedicated professionals: <br>- Thabo Mthembu: Founder & CEO with over 15 years in HR and employment equity.<br>- Lindiwe Nkosi: Skills Development Manager, expert in designing training programs.<br>- Michael van der Merwe: Compliance Consultant specializing in employment equity reporting. Visit our <a href="teams.html">Teams</a> page to learn more.';
  } else if (lowerMessage.includes('why choose') || lowerMessage.includes('why us') || lowerMessage.includes('what makes you different')) {
    return 'What makes ironWILL different: <br>- Strategic Thinking: Connecting compliance to business growth.<br>- Human-Centred Approach: People are at the heart of transformation.<br>- Practical Solutions: Reducing stress, saving time, and improving execution. See our <a href="why.html">Why Us</a> page for more.';
  } else if (lowerMessage.includes('contact') || lowerMessage.includes('how to reach') || lowerMessage.includes('email') || lowerMessage.includes('location')) {
    return 'You can contact us at info@ironwill.co.za. Our location is 1 New Street, Paarl, Newlink centre. Visit our <a href="contact.html">Contact</a> page or send us an email to get started.';
  } else if (lowerMessage.includes('skills development')) {
    return 'Our Skills Development services include support with workplace skills plans, annual training reports, learnerships, and development strategies. We help organizations build structured learning paths and upskill teams.';
  } else if (lowerMessage.includes('employment equity')) {
    return 'We assist businesses with employment equity planning, reporting, analysis, and compliance support. Our goal is to help organizations scale responsibly and sustainably through diversity-focused implementation.';
  } else if (lowerMessage.includes('training')) {
    return 'We provide custom training programmes designed to equip teams with practical, relevant, and measurable skills. Explore our <a href="services.html">Services</a> page for more.';
  } else if (lowerMessage.includes('compliance')) {
    return 'Our Compliance Consulting reduces audit stress with structured compliance systems and expert guidance tailored to your business. We connect compliance to long-term organisational development.';
  } else if (lowerMessage.includes('vision') || lowerMessage.includes('mission')) {
    return 'Our vision is to become a trusted partner in workforce transformation by making skills development and employment equity more strategic, effective, and accessible.';
  } else if (lowerMessage.includes('skeellix') || lowerMessage.includes('what is skeellix')) {
    return 'Skeellix is our innovative solution designed to transform and empower your workforce. It offers cutting-edge tools and features to drive meaningful results for organizations. Check out our <a href="Skeellix.html">Skeellix</a> page to watch the marketing video and learn more about its features.';
  } else if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('where are you')) {
    return 'Our office is located at 1 New Street, Paarl, Newlink centre.';
  } else if (lowerMessage.includes('help') || lowerMessage.includes('assist')) {
    return 'I\'m here to help! You can ask me about our services, team, why choose us, contact information, or anything else about ironWILL.';
  } else {
    return 'I\'m here to help with information about ironWILL. Try asking about our services, team, contact details, or why choose us!';
  }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', createChatbot);