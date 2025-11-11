
const messagesDiv = document.getElementById('messages');
    const messageInput = document.getElementById('messageInput');

    // Load messages from LocalStorage on page load
    let messages = JSON.parse(localStorage.getItem('chatMessages')) || [];
    messages.forEach(msg => displayMessage(msg));

    function sendMessage() {
      const text = messageInput.value.trim();
      if (text === '') return;

      const message = {
        text,
        time: new Date().toLocaleTimeString(),
        type: 'sent'
      };

      messages.push(message);
      localStorage.setItem('chatMessages', JSON.stringify(messages));

      displayMessage(message);
      messageInput.value = '';
      messagesDiv.scrollTop = messagesDiv.scrollHeight;

      // Simulate a received message after 1 second
      setTimeout(() => receiveMessage("This is a reply!"), 1000);
    }

    function receiveMessage(text) {
      const message = {
        text,
        time: new Date().toLocaleTimeString(),
        type: 'received'
      };

      messages.push(message);
      localStorage.setItem('chatMessages', JSON.stringify(messages));
      displayMessage(message);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    function displayMessage(msg) {
      const msgDiv = document.createElement('div');
      msgDiv.classList.add('message', msg.type);
      msgDiv.innerHTML = `${msg.text}<div class="timestamp">${msg.time}</div>`;
      messagesDiv.appendChild(msgDiv);
    }

    // Clear Chat function
    function clearChat() {
      if (confirm("Are you sure you want to clear all messages?")) {
        messages = [];
        localStorage.removeItem('chatMessages');
        messagesDiv.innerHTML = '';
      }
    }

    // Optional: Press Enter to send message
    messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });