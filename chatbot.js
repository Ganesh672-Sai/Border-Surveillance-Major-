const chatIcon = document.getElementById("chatbot-icon");
const chatBox = document.getElementById("chatbot-box");
const closeChat = document.getElementById("close-chat");
const sendBtn = document.getElementById("send-btn");
const chatInput = document.getElementById("chat-input");
const chatLog = document.getElementById("chat-log");

/* OPEN CHAT */
chatIcon.onclick = () => {
    chatBox.style.display = "flex";
};

/* CLOSE CHAT */
closeChat.onclick = () => {
    chatBox.style.display = "none";
};

/* Add message to chat */
function addMessage(text, sender) {
    let div = document.createElement("div");
    div.classList.add("msg");
    div.classList.add(sender === "user" ? "user-msg" : "bot-msg");
    div.innerText = text;
    chatLog.appendChild(div);
    chatLog.scrollTop = chatLog.scrollHeight;
}

/* Chatbot Replies */
function botReply(text) {
    text = text.toLowerCase();
    let reply = "";

    if (text.includes("hello") || text.includes("hi")) {
        reply = "Hello! 👋 How can I assist you with border surveillance today?";
    } 
    else if (text.includes("alert")) {
        reply = "You can check the Security Analytics page for recent alerts and incident logs.";
    }
    else if (text.includes("camera")) {
        reply = "Live surveillance feeds are available on the Monitoring System page.";
    }
    else if (text.includes("help")) {
        reply = "Sure! Tell me what you need help with — analytics, cameras, reports, or system status.";
    }
    else {
        reply = "I'm here to assist you with surveillance, analytics, and reports. Ask anything!";
    }

    setTimeout(() => addMessage(reply, "bot"), 400);
}

/* Send message */
sendBtn.onclick = () => {
    let text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    botReply(text);
    chatInput.value = "";
};

chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendBtn.click();
});
