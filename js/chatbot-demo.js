/* ============================================================
   YUVRAJ SINGH — AI AGENT DEMO SIMULATOR (CHATBOT-DEMO.JS)
   Interactive Conversational Sandbox for Website Visitors
============================================================ */

class PortfolioChatbotDemo {
  constructor() {
    this.messagesContainer = document.getElementById('chatbotMessages');
    this.inputField = document.getElementById('chatbotInput');
    this.sendBtn = document.getElementById('btnSendChat');
    this.quickPrompts = document.querySelectorAll('.quick-prompt-btn');

    if (!this.messagesContainer || !this.inputField) return;

    this.knowledgeBase = {
      services: "Yuvraj offers: 🚀 Modern Web & Web App Development, 🎬 Viral Video Editing, 📱 Social Media Management, and 🎯 Meta Ads & Paid Growth Funnels.",
      pricing: "Pricing depends on project scope and deliverables. Web development, video editing, and Meta Ads packages are tailored to your business goals. You can get an instant custom quote using the contact form below or on WhatsApp (+91 9761203713)!",
      calling: "Yuvraj builds high-converting landing pages, Meta Ads funnels, and digital branding systems designed to convert visitors into paying clients.",
      websites: "Yuvraj builds ultra-fast, modern, responsive websites and web applications tailored for conversion. Check out featured work above including Adv. Akhand Pratap Singh (akhandpratapsingh.com) and Om Banke Bihari Traders (ombankebiharitraders.vercel.app)!",
      contact: "You can reach Yuvraj directly via WhatsApp/Phone at +91 9761203713, email at thakuryuvrajsingh008@gmail.com, or through LinkedIn. Based in Aligarh, UP, serving global clients!",
      default: "That sounds like a great project! Yuvraj specializes in combining web development, creative design, and viral video editing to help brands scale fast. Would you like to schedule a quick discovery chat or discuss project requirements?"
    };

    this.init();
  }

  init() {
    this.sendBtn.addEventListener('click', () => this.handleSendMessage());
    this.inputField.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleSendMessage();
    });

    this.quickPrompts.forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.textContent.trim().replace(/^"|"$/g, '');
        this.inputField.value = text;
        this.handleSendMessage();
      });
    });
  }

  handleSendMessage() {
    const text = this.inputField.value.trim();
    if (!text) return;

    // Add User Message Bubble
    this.addBubble(text, 'user');
    this.inputField.value = '';
    this.inputField.focus();

    // Show Typing Indicator
    this.showTypingIndicator();

    // Generate Response
    setTimeout(() => {
      this.removeTypingIndicator();
      const response = this.matchResponse(text);
      this.addBubble(response, 'bot');
    }, 900);
  }

  matchResponse(text) {
    const query = text.toLowerCase();
    if (query.includes('service') || query.includes('what do you do') || query.includes('help')) {
      return this.knowledgeBase.services;
    }
    if (query.includes('cost') || query.includes('price') || query.includes('budget') || query.includes('charge')) {
      return this.knowledgeBase.pricing;
    }
    if (query.includes('call') || query.includes('voice') || query.includes('phone') || query.includes('agent')) {
      return this.knowledgeBase.calling;
    }
    if (query.includes('website') || query.includes('web dev') || query.includes('portfolio') || query.includes('sample')) {
      return this.knowledgeBase.websites;
    }
    if (query.includes('contact') || query.includes('hire') || query.includes('email') || query.includes('phone') || query.includes('number')) {
      return this.knowledgeBase.contact;
    }
    return this.knowledgeBase.default;
  }

  addBubble(text, sender) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    this.messagesContainer.appendChild(bubble);
    this.scrollToBottom();
  }

  showTypingIndicator() {
    const typing = document.createElement('div');
    typing.id = 'botTypingIndicator';
    typing.className = 'chat-bubble bot';
    typing.innerHTML = '<span style="opacity:0.6;"><i class="fa-solid fa-ellipsis fa-fade"></i> AI Assistant is typing...</span>';
    this.messagesContainer.appendChild(typing);
    this.scrollToBottom();
  }

  removeTypingIndicator() {
    const typing = document.getElementById('botTypingIndicator');
    if (typing) typing.remove();
  }

  scrollToBottom() {
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new PortfolioChatbotDemo();
});
