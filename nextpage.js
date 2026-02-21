function toggleChatbot() {
    const bot = document.getElementById("chatbotBox");
    bot.style.display = bot.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();
    if (message === "") return;

    addMessage(message, "user-message");
    input.value = "";

    setTimeout(() => botReply(message), 600);
}

function addMessage(text, className) {
    const chat = document.getElementById("chatMessages");
    const msg = document.createElement("div");
    msg.classList.add("message", className);
    msg.textContent = text;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

function botReply(userText) {
    let reply = "";

    userText = userText.toLowerCase();

    if (userText.includes("hello") || userText.includes("hi")) {
        reply = "Hello! How can I assist with surveillance or security today?";
    }
    else if (userText.includes("alert")) {
        reply = "The alert system is running. No critical threats detected currently.";
    }
    else if (userText.includes("status")) {
        reply = "All surveillance cameras are operational. No unusual movement detected.";
    }
    else if (userText.includes("help")) {
        reply = "Sure! You can ask about alerts, camera status, security reports, or system details.";
    }
    else {
        reply = "I am analyzing your query. Please provide more details regarding border security.";
    }

    addMessage(reply, "bot-message");
}
